import { describe, it, expect } from 'vitest';
import { calculateRentalPricing, canTransitionRental } from './rentals';
import { RentalStatus } from '@prisma/client';

describe('Rental Calculations & State Transitions', () => {
  it('correctly calculates rental fee, deposit, and service fee for 10 days', () => {
    const start = new Date('2026-11-01');
    const end = new Date('2026-11-11');
    const pricing = calculateRentalPricing(15.0, 300.0, start, end);

    expect(pricing.days).toBe(10);
    expect(pricing.dailyRate).toBe(15.0);
    expect(pricing.rentalFee).toBe(150.0);
    expect(pricing.depositAmount).toBe(300.0);
    // Platform fee 5% of 150 = 7.5, minimum fee is 25.0
    expect(pricing.serviceFee).toBe(25.0);
    expect(pricing.totalAmount).toBe(150 + 300 + 25);
  });

  it('applies percentage fee when 5% exceeds minimum service fee', () => {
    const start = new Date('2026-11-01');
    const end = new Date('2026-11-31'); // 30 days
    // 30 days * 30/day = 900. 5% of 900 = 45.0 (> 25.0 min fee)
    const pricing = calculateRentalPricing(30.0, 500.0, start, end);

    expect(pricing.rentalFee).toBe(900.0);
    expect(pricing.serviceFee).toBe(45.0);
    expect(pricing.totalAmount).toBe(900 + 500 + 45);
  });

  it('throws error when end date is not after start date', () => {
    const start = new Date('2026-11-10');
    const end = new Date('2026-11-05');
    expect(() => calculateRentalPricing(10, 100, start, end)).toThrow('End date must be after start date');
  });

  it('validates legitimate rental lifecycle transitions', () => {
    expect(canTransitionRental(RentalStatus.REQUESTED, RentalStatus.APPROVED)).toBe(true);
    expect(canTransitionRental(RentalStatus.APPROVED, RentalStatus.ACTIVE)).toBe(true);
    expect(canTransitionRental(RentalStatus.ACTIVE, RentalStatus.RETURN_REQUESTED)).toBe(true);
    expect(canTransitionRental(RentalStatus.RETURN_REQUESTED, RentalStatus.RETURNED)).toBe(true);
    expect(canTransitionRental(RentalStatus.RETURNED, RentalStatus.DEPOSIT_SETTLED)).toBe(true);
  });

  it('prevents settling deposit before book is returned', () => {
    expect(canTransitionRental(RentalStatus.ACTIVE, RentalStatus.DEPOSIT_SETTLED)).toBe(false);
  });
});
