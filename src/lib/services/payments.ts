import crypto from 'crypto';
import { prisma } from '../prisma';
import { PaymentProvider, PaymentStatus, OrderStatus, RentalStatus, ListingStatus } from '@prisma/client';

export interface CreatePaymentOrderParams {
  amount: number; // in INR
  currency?: string;
  orderId?: string;
  rentalId?: string;
  userId: string;
}

export interface PaymentVerificationParams {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}

const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || 'rzp_test_bookloop_sandbox';
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || 'rzp_secret_dummy_test_only';
const ENABLE_SIMULATOR = process.env.ENABLE_PAYMENT_SIMULATOR === 'true' || process.env.NODE_ENV !== 'production';

/**
 * Creates a payment order (via Razorpay or Development Simulator)
 */
export async function createPaymentOrder(params: CreatePaymentOrderParams) {
  const { amount, currency = 'INR', orderId, rentalId, userId } = params;

  if (amount <= 0) {
    throw new Error('Payment amount must be greater than zero');
  }

  const amountInPaise = Math.round(amount * 100);
  const orderRef = `order_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

  // Create payment record in database
  const payment = await prisma.payment.create({
    data: {
      userId,
      orderId,
      rentalId,
      amount,
      currency,
      provider: ENABLE_SIMULATOR ? PaymentProvider.SIMULATED_DEV : PaymentProvider.RAZORPAY,
      orderRef,
      transactionId: `tx_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      status: PaymentStatus.INITIATED,
    },
  });

  return {
    paymentId: payment.id,
    orderRef,
    amount: amountInPaise,
    currency,
    keyId: RAZORPAY_KEY_ID,
    isSimulator: ENABLE_SIMULATOR,
  };
}

/**
 * Verifies Razorpay HMAC SHA256 Signature
 */
export function verifyRazorpaySignature(
  orderId: string,
  paymentId: string,
  signature: string
): boolean {
  if (ENABLE_SIMULATOR && signature.startsWith('simulated_sig_')) {
    return true;
  }

  const body = `${orderId}|${paymentId}`;
  const expectedSignature = crypto
    .createHmac('sha256', RAZORPAY_KEY_SECRET)
    .update(body.toString())
    .digest('hex');

  return crypto.timingSafeEqual(Buffer.from(expectedSignature), Buffer.from(signature));
}

/**
 * Verifies payment and reconciles order/rental status idempotently in a transaction
 */
export async function processPaymentSuccess(params: {
  paymentId: string;
  transactionId: string;
  signature: string;
  webhookEventId?: string;
  rawEvent?: any;
}) {
  const { paymentId, transactionId, signature, webhookEventId, rawEvent } = params;

  return prisma.$transaction(async (tx) => {
    const payment = await tx.payment.findUnique({
      where: { id: paymentId },
      include: { order: true, rental: true },
    });

    if (!payment) {
      throw new Error('Payment record not found');
    }

    // Idempotency: if already SUCCESS, return without duplicate fulfillment
    if (payment.status === PaymentStatus.SUCCESS) {
      return { success: true, alreadyProcessed: true, payment };
    }

    // Update payment record
    const updatedPayment = await tx.payment.update({
      where: { id: paymentId },
      data: {
        status: PaymentStatus.SUCCESS,
        transactionId,
        signature,
        webhookEventId,
        rawWebhookEvent: rawEvent || undefined,
      },
    });

    // 1. If linked to an Order
    if (payment.orderId) {
      await tx.order.update({
        where: { id: payment.orderId },
        data: {
          status: OrderStatus.PAID,
        },
      });

      // Mark the listing as COMMITTED to avoid double-sale
      if (payment.order?.listingId) {
        await tx.listing.update({
          where: { id: payment.order.listingId },
          data: { status: ListingStatus.COMMITTED },
        });
      }

      // Record in audit log
      await tx.auditLog.create({
        data: {
          action: 'PAYMENT_SUCCESS_ORDER',
          entity: 'Order',
          entityId: payment.orderId,
          userId: payment.userId,
          details: { amount: payment.amount, transactionId },
        },
      });
    }

    // 2. If linked to a Rental
    if (payment.rentalId) {
      await tx.rental.update({
        where: { id: payment.rentalId },
        data: {
          status: RentalStatus.ACTIVE,
          handoverConfirmedAt: new Date(),
        },
      });

      // Record in audit log
      await tx.auditLog.create({
        data: {
          action: 'PAYMENT_SUCCESS_RENTAL',
          entity: 'Rental',
          entityId: payment.rentalId,
          userId: payment.userId,
          details: { amount: payment.amount, transactionId },
        },
      });
    }

    return { success: true, alreadyProcessed: false, payment: updatedPayment };
  });
}
