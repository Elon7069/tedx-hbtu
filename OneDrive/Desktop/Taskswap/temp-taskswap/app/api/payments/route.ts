import { NextRequest, NextResponse } from 'next/server';
import { withAuth, requireRole } from '@/lib/auth/middleware';
import { supabaseAdmin } from '@/lib/supabase/server';
import { createPaymentSchema } from '@/lib/validations';
import { createPaymentOrder } from '@/lib/cashfree';
import { z } from 'zod';

// GET /api/payments - Get payments for a contract
export const GET = withAuth(async (request: NextRequest, user) => {
  try {
    const { searchParams } = new URL(request.url);
    const contractId = searchParams.get('contract_id');

    if (!contractId) {
      return NextResponse.json(
        { error: 'Contract ID is required' },
        { status: 400 }
      );
    }

    // Check if user has access to this contract
    const { data: contract, error: contractError } = await supabaseAdmin
      .from('contracts')
      .select('client_id, freelancer_id')
      .eq('id', contractId)
      .single();

    if (contractError || !contract) {
      return NextResponse.json(
        { error: 'Contract not found' },
        { status: 404 }
      );
    }

    const hasAccess = 
      user.id === contract.client_id || 
      user.id === contract.freelancer_id || 
      user.role === 'ADMIN';

    if (!hasAccess) {
      return NextResponse.json(
        { error: 'Access denied' },
        { status: 403 }
      );
    }

    const { data: payments, error } = await supabaseAdmin
      .from('payments')
      .select('*')
      .eq('contract_id', contractId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Payments query error:', error);
      return NextResponse.json(
        { error: 'Failed to fetch payments' },
        { status: 500 }
      );
    }

    return NextResponse.json({ payments: payments || [] });
  } catch (error) {
    console.error('Get payments error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
});

// POST /api/payments - Create payment order (10% upfront or 90% completion)
export const POST = withAuth(async (request: NextRequest, user) => {
  try {
    requireRole(user, ['CLIENT']);

    const body = await request.json();
    const { contract_id, amount, type } = createPaymentSchema.parse(body);

    // Get contract details
    const { data: contract, error: contractError } = await supabaseAdmin
      .from('contracts')
      .select(`
        *,
        job:jobs(id, title),
        client:users!contracts_client_id_fkey(id, name, email, phone),
        freelancer:users!contracts_freelancer_id_fkey(id, name, email)
      `)
      .eq('id', contract_id)
      .single();

    if (contractError || !contract) {
      return NextResponse.json(
        { error: 'Contract not found' },
        { status: 404 }
      );
    }

    // Only client can create payments
    if (contract.client_id !== user.id) {
      return NextResponse.json(
        { error: 'Only the client can initiate payments' },
        { status: 403 }
      );
    }

    if (contract.status !== 'ACTIVE') {
      return NextResponse.json(
        { error: 'Contract must be active to process payments' },
        { status: 400 }
      );
    }

    // Validate payment type and amount
    if (type === 'UPFRONT' && amount !== contract.amount * 0.1) {
      return NextResponse.json(
        { error: 'Upfront payment must be exactly 10% of contract amount' },
        { status: 400 }
      );
    }

    if (type === 'COMPLETION' && amount !== contract.amount * 0.9) {
      return NextResponse.json(
        { error: 'Completion payment must be exactly 90% of contract amount' },
        { status: 400 }
      );
    }

    // Check if payment of this type already exists
    const { data: existingPayment } = await supabaseAdmin
      .from('payments')
      .select('id')
      .eq('contract_id', contract_id)
      .eq('type', type)
      .single();

    if (existingPayment) {
      return NextResponse.json(
        { error: `${type.toLowerCase()} payment already exists for this contract` },
        { status: 409 }
      );
    }

    // Calculate transaction fee (2.5% of amount)
    const transactionFee = amount * 0.025;
    const netAmount = amount - transactionFee;

    // Generate unique order ID
    const orderId = `TSW_${contract_id}_${type}_${Date.now()}`;

    try {
      // Create Cashfree payment order
      const baseUrl = new URL(request.url).origin;
      const paymentOrder = await createPaymentOrder({
        orderId,
        orderAmount: amount,
        customerName: contract.client.name,
        customerEmail: contract.client.email,
        customerPhone: contract.client.phone || '+919999999999',
        returnUrl: `${baseUrl}/dashboard/payments/success?order_id=${orderId}`,
        notifyUrl: `${baseUrl}/api/payments/webhook`,
        orderNote: `${type} payment for ${contract.job.title}`,
      });

      // Save payment record
      const { data: payment, error: paymentError } = await supabaseAdmin
        .from('payments')
        .insert({
          contract_id,
          amount,
          type,
          status: 'PENDING',
          cashfree_order_id: orderId,
          transaction_fee: transactionFee,
          net_amount: netAmount,
          metadata: {
            payment_session_id: paymentOrder.paymentSessionId,
            payment_links: paymentOrder.paymentLinks,
          },
        })
        .select()
        .single();

      if (paymentError) {
        console.error('Payment record creation error:', paymentError);
        return NextResponse.json(
          { error: 'Failed to create payment record' },
          { status: 500 }
        );
      }

      return NextResponse.json({
        payment: {
          id: payment.id,
          orderId: paymentOrder.orderId,
          amount: payment.amount,
          type: payment.type,
          status: payment.status,
          paymentLinks: paymentOrder.paymentLinks,
        },
      }, { status: 201 });

    } catch (cashfreeError) {
      console.error('Cashfree error:', cashfreeError);
      return NextResponse.json(
        { error: 'Failed to create payment order' },
        { status: 500 }
      );
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.issues },
        { status: 400 }
      );
    }

    console.error('Create payment error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
});