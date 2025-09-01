import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/server';
import { verifyWebhookSignature, getOrderStatus } from '@/lib/cashfree';

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get('x-webhook-signature');
    const timestamp = request.headers.get('x-webhook-timestamp');

    if (!signature || !timestamp) {
      console.error('Missing webhook signature or timestamp');
      return NextResponse.json(
        { error: 'Missing signature or timestamp' },
        { status: 400 }
      );
    }

    // Verify webhook signature
    const isValid = verifyWebhookSignature(body, signature, timestamp);
    if (!isValid) {
      console.error('Invalid webhook signature');
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 401 }
      );
    }

    const webhookData = JSON.parse(body);
    const { type, data } = webhookData;

    if (type !== 'PAYMENT_SUCCESS_WEBHOOK' && type !== 'PAYMENT_FAILED_WEBHOOK') {
      console.log('Ignoring webhook type:', type);
      return NextResponse.json({ status: 'ignored' });
    }

    const orderId = data.order?.order_id;
    const paymentStatus = data.payment?.payment_status;

    if (!orderId) {
      console.error('Missing order ID in webhook');
      return NextResponse.json(
        { error: 'Missing order ID' },
        { status: 400 }
      );
    }

    // Find payment record
    const { data: payment, error: paymentError } = await supabaseAdmin
      .from('payments')
      .select(`
        *,
        contract:contracts(
          id,
          status,
          amount,
          freelancer:users!contracts_freelancer_id_fkey(id, email, name)
        )
      `)
      .eq('cashfree_order_id', orderId)
      .single();

    if (paymentError || !payment) {
      console.error('Payment record not found:', orderId);
      return NextResponse.json(
        { error: 'Payment record not found' },
        { status: 404 }
      );
    }

    // Determine new payment status
    let newStatus: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';
    
    switch (paymentStatus) {
      case 'SUCCESS':
        newStatus = 'COMPLETED';
        break;
      case 'FAILED':
      case 'CANCELLED':
        newStatus = 'FAILED';
        break;
      case 'PENDING':
        newStatus = 'PROCESSING';
        break;
      default:
        newStatus = 'PENDING';
    }

    // Update payment status
    const { error: updateError } = await supabaseAdmin
      .from('payments')
      .update({
        status: newStatus,
        cashfree_payment_id: data.payment?.cf_payment_id,
        processed_at: new Date().toISOString(),
        metadata: {
          ...payment.metadata,
          webhook_data: data,
        },
      })
      .eq('id', payment.id);

    if (updateError) {
      console.error('Failed to update payment status:', updateError);
      return NextResponse.json(
        { error: 'Failed to update payment status' },
        { status: 500 }
      );
    }

    // Handle completion payment success
    if (newStatus === 'COMPLETED' && payment.type === 'COMPLETION') {
      // Mark contract as completed
      await supabaseAdmin
        .from('contracts')
        .update({
          status: 'COMPLETED',
          end_date: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', payment.contract_id);

      // Update job status
      await supabaseAdmin
        .from('jobs')
        .update({
          status: 'COMPLETED',
          updated_at: new Date().toISOString(),
        })
        .eq('id', payment.contract.job_id);

      // Update freelancer earnings
      await supabaseAdmin
        .from('users')
        .update({
          total_earned: payment.contract.freelancer.total_earned + payment.net_amount,
          total_jobs_completed: payment.contract.freelancer.total_jobs_completed + 1,
          updated_at: new Date().toISOString(),
        })
        .eq('id', payment.contract.freelancer_id);
    }

    // Handle upfront payment success
    if (newStatus === 'COMPLETED' && payment.type === 'UPFRONT') {
      // Update contract status to indicate upfront payment received
      await supabaseAdmin
        .from('contracts')
        .update({
          metadata: {
            ...payment.contract.metadata,
            upfront_payment_completed: true,
          },
          updated_at: new Date().toISOString(),
        })
        .eq('id', payment.contract_id);
    }

    console.log(`Payment ${orderId} status updated to ${newStatus}`);
    
    return NextResponse.json({
      status: 'success',
      message: 'Webhook processed successfully',
    });

  } catch (error) {
    console.error('Webhook processing error:', error);
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    );
  }
}