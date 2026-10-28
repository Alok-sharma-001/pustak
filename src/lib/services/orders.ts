import { prisma } from '../prisma';
import { OrderStatus, ListingStatus, ListingType } from '@prisma/client';

export const PLATFORM_ORDER_FEE_PERCENT = 0.05; // 5%
export const MIN_ORDER_PLATFORM_FEE = 15.0; // ₹15

export interface OrderPriceBreakdown {
  itemPrice: number;
  platformFee: number;
  totalAmount: number;
}

export function calculateOrderPricing(askingPrice: number): OrderPriceBreakdown {
  if (askingPrice < 0) {
    throw new Error('Price cannot be negative');
  }
  const calculatedFee = askingPrice * PLATFORM_ORDER_FEE_PERCENT;
  const platformFee = Math.max(MIN_ORDER_PLATFORM_FEE, Math.round(calculatedFee * 100) / 100);
  const totalAmount = Math.round((askingPrice + platformFee) * 100) / 100;

  return {
    itemPrice: askingPrice,
    platformFee,
    totalAmount,
  };
}

/**
 * Order State Machine
 */
const VALID_ORDER_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  PENDING: [OrderStatus.PAID, OrderStatus.CANCELLED],
  PAID: [OrderStatus.CONFIRMED, OrderStatus.CANCELLED, OrderStatus.REFUNDED],
  CONFIRMED: [OrderStatus.SHIPPED_OR_HANDED_OVER, OrderStatus.CANCELLED, OrderStatus.REFUNDED],
  SHIPPED_OR_HANDED_OVER: [OrderStatus.COMPLETED, OrderStatus.CANCELLED, OrderStatus.REFUNDED],
  COMPLETED: [OrderStatus.REFUNDED],
  CANCELLED: [],
  REFUNDED: [],
};

export function canTransitionOrder(from: OrderStatus, to: OrderStatus): boolean {
  return VALID_ORDER_TRANSITIONS[from]?.includes(to) ?? false;
}
