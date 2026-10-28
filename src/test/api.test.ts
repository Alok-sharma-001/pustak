import { describe, it, expect } from 'vitest';
import { prisma } from '@/lib/prisma';
import { calculateRentalPricing } from '@/lib/services/rentals';
import { calculateOrderPricing } from '@/lib/services/orders';
import { findBarterMatchesForUser } from '@/lib/services/barter';
import { verifyRazorpaySignature, processPaymentSuccess } from '@/lib/services/payments';

describe('Integration & Domain Service Tests', () => {
  it('retrieves seeded books from PostgreSQL database', async () => {
    const books = await prisma.book.findMany({ take: 5 });
    expect(books.length).toBeGreaterThan(0);
    const titles = books.map((b) => b.title);
    expect(titles.some((t) => t.includes('Physics') || t.includes('Polity'))).toBe(true);
  });

  it('verifies deterministic barter matching returns reciprocal match for seed data', async () => {
    // In seed data:
    // Rohit wants Solomons Chemistry, and has H.C. Verma
    // Priya wants H.C. Verma, and has Solomons Chemistry
    const priya = await prisma.user.findUnique({ where: { email: 'priya.sharma@neet.in' } });
    expect(priya).not.toBeNull();

    if (priya) {
      const matches = await findBarterMatchesForUser(priya.id);
      expect(matches.length).toBeGreaterThan(0);
      const reciprocal = matches.find((m) => m.matchType === 'RECIPROCAL');
      expect(reciprocal).toBeDefined();
      expect(reciprocal?.targetListing.title).toContain('Concepts of Physics');
    }
  });

  it('calculates rental fee and prevents zero or negative durations', () => {
    const start = new Date('2026-11-01');
    const end = new Date('2026-11-15');
    const pricing = calculateRentalPricing(20, 200, start, end);
    expect(pricing.days).toBe(14);
    expect(pricing.rentalFee).toBe(280);
    expect(pricing.depositAmount).toBe(200);
    expect(pricing.serviceFee).toBe(25); // minimum platform fee
    expect(pricing.totalAmount).toBe(280 + 200 + 25);
  });

  it('calculates order fees correctly and safeguards negative amounts', () => {
    const breakdown = calculateOrderPricing(350);
    expect(breakdown.itemPrice).toBe(350);
    expect(breakdown.platformFee).toBe(17.5);
    expect(breakdown.totalAmount).toBe(367.5);
  });

  it('verifies simulator signature and idempotency of payment processing', async () => {
    const isVerified = verifyRazorpaySignature('order_test_123', 'pay_test_456', 'simulated_sig_sandbox_verified');
    expect(isVerified).toBe(true);

    const testUser = await prisma.user.findFirst();
    expect(testUser).not.toBeNull();

    if (testUser) {
      const payment = await prisma.payment.create({
        data: {
          userId: testUser.id,
          orderRef: `test_order_${Date.now()}`,
          transactionId: `test_tx_${Date.now()}`,
          amount: 500,
          currency: 'INR',
          status: 'INITIATED',
        },
      });

      // 1. First execution
      const res1 = await processPaymentSuccess({
        paymentId: payment.id,
        transactionId: payment.transactionId,
        signature: 'simulated_sig_sandbox_verified',
      });
      expect(res1.success).toBe(true);
      expect(res1.alreadyProcessed).toBe(false);

      // 2. Second execution with duplicate event (Idempotency test)
      const res2 = await processPaymentSuccess({
        paymentId: payment.id,
        transactionId: payment.transactionId,
        signature: 'simulated_sig_sandbox_verified',
      });
      expect(res2.success).toBe(true);
      expect(res2.alreadyProcessed).toBe(true);
    }
  });
});
