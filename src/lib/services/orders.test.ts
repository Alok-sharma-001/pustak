import { describe, it, expect } from 'vitest';
import { calculateOrderPricing, canTransitionOrder } from './orders';
import { OrderStatus } from '@prisma/client';

describe('Order Calculations & State Transitions', () => {
  it('correctly calculates order price and minimum platform fee', () => {
    // 200 asking price: 5% is 10, min fee is 15
    const breakdown = calculateOrderPricing(200.0);
    expect(breakdown.itemPrice).toBe(200.0);
    expect(breakdown.platformFee).toBe(15.0);
    expect(breakdown.totalAmount).toBe(215.0);
  });

  it('calculates proportional 5% fee for larger textbook amounts', () => {
    // 800 asking price: 5% is 40 (> 15)
    const breakdown = calculateOrderPricing(800.0);
    expect(breakdown.itemPrice).toBe(800.0);
    expect(breakdown.platformFee).toBe(40.0);
    expect(breakdown.totalAmount).toBe(840.0);
  });

  it('rejects negative asking price', () => {
    expect(() => calculateOrderPricing(-50)).toThrow('Price cannot be negative');
  });

  it('validates order status transitions', () => {
    expect(canTransitionOrder(OrderStatus.PENDING, OrderStatus.PAID)).toBe(true);
    expect(canTransitionOrder(OrderStatus.PAID, OrderStatus.CONFIRMED)).toBe(true);
    expect(canTransitionOrder(OrderStatus.CONFIRMED, OrderStatus.SHIPPED_OR_HANDED_OVER)).toBe(true);
    expect(canTransitionOrder(OrderStatus.SHIPPED_OR_HANDED_OVER, OrderStatus.COMPLETED)).toBe(true);
  });

  it('prevents jumping directly from PENDING to COMPLETED without payment', () => {
    expect(canTransitionOrder(OrderStatus.PENDING, OrderStatus.COMPLETED)).toBe(false);
  });
});
