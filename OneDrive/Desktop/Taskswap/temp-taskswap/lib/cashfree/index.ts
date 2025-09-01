import { Cashfree } from 'cashfree-pg';

// Initialize Cashfree
export const cashfree = new Cashfree({
  env: process.env.NODE_ENV === 'production' ? 'PRODUCTION' : 'SANDBOX'
});

// Set credentials
if (!process.env.CASHFREE_CLIENT_ID || !process.env.CASHFREE_CLIENT_SECRET) {
  throw new Error('Cashfree credentials are not configured');
}

cashfree.XClientId = process.env.CASHFREE_CLIENT_ID;
cashfree.XClientSecret = process.env.CASHFREE_CLIENT_SECRET;

export interface CreateOrderRequest {
  orderId: string;
  orderAmount: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  returnUrl: string;
  notifyUrl: string;
  orderNote?: string;
}

export interface CreateOrderResponse {
  orderId: string;
  paymentSessionId: string;
  paymentLinks: {
    web: string;
    mobile: string;
  };
}

export async function createPaymentOrder(request: CreateOrderRequest): Promise<CreateOrderResponse> {
  try {
    const orderRequest = {
      order_id: request.orderId,
      order_amount: request.orderAmount,
      order_currency: 'INR',
      customer_details: {
        customer_id: request.customerEmail,
        customer_name: request.customerName,
        customer_email: request.customerEmail,
        customer_phone: request.customerPhone,
      },
      order_meta: {
        return_url: request.returnUrl,
        notify_url: request.notifyUrl,
      },
      order_note: request.orderNote || 'TaskSwap Payment',
      order_expiry_time: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 24 hours
    };

    const response = await cashfree.PGCreateOrder('2022-09-01', orderRequest);
    
    if (!response.data || !response.data.payment_session_id) {
      throw new Error('Failed to create Cashfree order');
    }

    return {
      orderId: request.orderId,
      paymentSessionId: response.data.payment_session_id,
      paymentLinks: {
        web: `https://payments${process.env.NODE_ENV === 'production' ? '' : '-test'}.cashfree.com/pay/${response.data.payment_session_id}`,
        mobile: `https://payments${process.env.NODE_ENV === 'production' ? '' : '-test'}.cashfree.com/pay/mobile/${response.data.payment_session_id}`,
      },
    };
  } catch (error) {
    console.error('Cashfree order creation error:', error);
    throw new Error('Failed to create payment order');
  }
}

export async function getOrderStatus(orderId: string) {
  try {
    const response = await cashfree.PGOrderFetchPayments('2022-09-01', orderId);
    return response.data;
  } catch (error) {
    console.error('Cashfree order status error:', error);
    throw new Error('Failed to fetch order status');
  }
}

export async function verifyPayment(orderId: string) {
  try {
    const response = await cashfree.PGOrderFetchPayments('2022-09-01', orderId);
    const payments = response.data;
    
    if (payments && payments.length > 0) {
      const latestPayment = payments[0];
      return {
        orderId,
        paymentStatus: latestPayment.payment_status,
        paymentAmount: latestPayment.payment_amount,
        paymentTime: latestPayment.payment_time,
        paymentId: latestPayment.cf_payment_id,
      };
    }
    
    return null;
  } catch (error) {
    console.error('Payment verification error:', error);
    throw new Error('Failed to verify payment');
  }
}

// Webhook signature verification
export function verifyWebhookSignature(
  rawBody: string,
  signature: string,
  timestamp: string
): boolean {
  try {
    // Cashfree webhook signature verification
    // This is a simplified version - implement actual signature verification based on Cashfree docs
    const expectedSignature = require('crypto')
      .createHmac('sha256', process.env.CASHFREE_CLIENT_SECRET!)
      .update(timestamp + rawBody)
      .digest('base64');
    
    return signature === expectedSignature;
  } catch (error) {
    console.error('Signature verification error:', error);
    return false;
  }
}