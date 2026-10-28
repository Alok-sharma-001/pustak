import { prisma } from '../prisma';
import { RentalStatus, ListingStatus, ListingType } from '@prisma/client';

export interface RentalPriceBreakdown {
  days: number;
  dailyRate: number;
  rentalFee: number;
  depositAmount: number;
  serviceFee: number;
  totalAmount: number;
}

export const PLATFORM_SERVICE_FEE_PERCENT = 0.05; // 5%
export const MIN_SERVICE_FEE = 25.0; // ₹25

export function calculateRentalPricing(
  dailyRate: number,
  depositAmount: number,
  startDate: Date,
  endDate: Date
): RentalPriceBreakdown {
  const diffTime = endDate.getTime() - startDate.getTime();
  const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (days <= 0) {
    throw new Error('End date must be after start date');
  }

  const rentalFee = Math.round(dailyRate * days * 100) / 100;
  const calculatedFee = rentalFee * PLATFORM_SERVICE_FEE_PERCENT;
  const serviceFee = Math.max(MIN_SERVICE_FEE, Math.round(calculatedFee * 100) / 100);
  const totalAmount = Math.round((rentalFee + depositAmount + serviceFee) * 100) / 100;

  return {
    days,
    dailyRate,
    rentalFee,
    depositAmount,
    serviceFee,
    totalAmount,
  };
}

/**
 * Checks if the listing has any overlapping active or approved rentals
 */
export async function checkRentalAvailability(
  listingId: string,
  startDate: Date,
  endDate: Date,
  excludeRentalId?: string
): Promise<{ available: boolean; conflictReason?: string }> {
  const listing = await prisma.listing.findUnique({
    where: { id: listingId },
  });

  if (!listing) {
    return { available: false, conflictReason: 'Listing not found' };
  }

  if (listing.status !== ListingStatus.ACTIVE) {
    return { available: false, conflictReason: `Listing is currently ${listing.status}` };
  }

  if (listing.listingType !== ListingType.RENT) {
    return { available: false, conflictReason: 'Listing is not available for rent' };
  }

  const diffTime = endDate.getTime() - startDate.getTime();
  const requestedDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (listing.rentalPeriodDaysMin && requestedDays < listing.rentalPeriodDaysMin) {
    return {
      available: false,
      conflictReason: `Minimum rental duration is ${listing.rentalPeriodDaysMin} days`,
    };
  }

  if (listing.rentalPeriodDaysMax && requestedDays > listing.rentalPeriodDaysMax) {
    return {
      available: false,
      conflictReason: `Maximum rental duration is ${listing.rentalPeriodDaysMax} days`,
    };
  }

  // Check for date conflicts with already approved/active rentals
  const conflictingRentals = await prisma.rental.findMany({
    where: {
      listingId,
      id: excludeRentalId ? { not: excludeRentalId } : undefined,
      status: {
        in: [RentalStatus.APPROVED, RentalStatus.ACTIVE, RentalStatus.RETURN_REQUESTED],
      },
      AND: [
        { startDate: { lte: endDate } },
        { endDate: { gte: startDate } },
      ],
    },
  });

  if (conflictingRentals.length > 0) {
    return {
      available: false,
      conflictReason: 'The book is already reserved for these dates by another student',
    };
  }

  return { available: true };
}

/**
 * Rental State Machine
 */
const VALID_RENTAL_TRANSITIONS: Record<RentalStatus, RentalStatus[]> = {
  REQUESTED: [RentalStatus.APPROVED, RentalStatus.CANCELLED],
  APPROVED: [RentalStatus.PAYMENT_PENDING, RentalStatus.ACTIVE, RentalStatus.CANCELLED],
  PAYMENT_PENDING: [RentalStatus.ACTIVE, RentalStatus.CANCELLED],
  ACTIVE: [RentalStatus.RETURN_REQUESTED, RentalStatus.DISPUTED],
  RETURN_REQUESTED: [RentalStatus.RETURNED, RentalStatus.DISPUTED],
  RETURNED: [RentalStatus.DEPOSIT_SETTLED, RentalStatus.DISPUTED],
  DEPOSIT_SETTLED: [RentalStatus.DISPUTED],
  CANCELLED: [],
  DISPUTED: [RentalStatus.DEPOSIT_SETTLED, RentalStatus.CANCELLED],
};

export function canTransitionRental(from: RentalStatus, to: RentalStatus): boolean {
  return VALID_RENTAL_TRANSITIONS[from]?.includes(to) ?? false;
}
