import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';
import { rentalRequestSchema } from '@/lib/validations';
import { calculateRentalPricing, checkRentalAvailability } from '@/lib/services/rentals';
import { createNotification } from '@/lib/services/notifications';
import { RentalStatus, NotificationType } from '@prisma/client';

export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth(req);

    const [asRenter, asOwner] = await Promise.all([
      prisma.rental.findMany({
        where: { renterId: user.id },
        include: {
          listing: {
            include: {
              book: true,
              user: { select: { id: true, name: true, city: true, email: true } },
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.rental.findMany({
        where: { listing: { userId: user.id } },
        include: {
          listing: { include: { book: true } },
          renter: { select: { id: true, name: true, city: true, college: true, email: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    return NextResponse.json({ asRenter, asOwner });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Please sign in to view rentals' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await requireAuth(req);
    const body = await req.json();
    const validated = rentalRequestSchema.parse(body);

    const startDate = new Date(validated.startDate);
    const endDate = new Date(validated.endDate);

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      return NextResponse.json({ error: 'Invalid dates provided' }, { status: 400 });
    }

    if (endDate <= startDate) {
      return NextResponse.json({ error: 'Return date must be strictly after rental start date' }, { status: 400 });
    }

    // 1. Check availability and duration limits
    const availability = await checkRentalAvailability(validated.listingId, startDate, endDate);
    if (!availability.available) {
      return NextResponse.json({ error: availability.conflictReason || 'Book unavailable for rental' }, { status: 400 });
    }

    // 2. Fetch listing details to calculate fees
    const listing = await prisma.listing.findUnique({
      where: { id: validated.listingId },
      include: { book: true, user: true },
    });

    if (!listing || !listing.rentalRateDaily) {
      return NextResponse.json({ error: 'Listing does not have rental rates configured' }, { status: 400 });
    }

    if (listing.userId === user.id) {
      return NextResponse.json({ error: 'You cannot rent your own listed book' }, { status: 400 });
    }

    // 3. Compute price breakdown
    const pricing = calculateRentalPricing(
      listing.rentalRateDaily,
      listing.depositAmount || 0,
      startDate,
      endDate
    );

    // 4. Create rental booking record
    const rental = await prisma.rental.create({
      data: {
        renterId: user.id,
        listingId: listing.id,
        startDate,
        endDate,
        dailyRate: pricing.dailyRate,
        rentalFee: pricing.rentalFee,
        depositAmount: pricing.depositAmount,
        serviceFee: pricing.serviceFee,
        totalAmount: pricing.totalAmount,
        status: RentalStatus.REQUESTED,
      },
      include: {
        listing: { include: { book: true } },
      },
    });

    // 5. Notify owner
    await createNotification({
      userId: listing.userId,
      type: NotificationType.RENTAL_UPDATE,
      title: 'New Rental Request!',
      message: `${user.name} requested to rent "${listing.book.title}" for ${pricing.days} days. Total: ₹${pricing.totalAmount}.`,
      link: '/dashboard/rentals',
      sendEmailCopy: true,
      emailTo: listing.user.email,
    });

    return NextResponse.json({ rental, pricing, message: 'Rental request submitted successfully' }, { status: 201 });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Please sign in to rent a book' }, { status: 401 });
    }
    if (error.errors) {
      return NextResponse.json({ error: error.errors[0]?.message || 'Validation error' }, { status: 400 });
    }
    console.error('Rental create error:', error);
    return NextResponse.json({ error: 'Failed to create rental request' }, { status: 500 });
  }
}
