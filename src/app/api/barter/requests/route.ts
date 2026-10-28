import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';
import { barterRequestSchema } from '@/lib/validations';
import { createNotification } from '@/lib/services/notifications';
import { BarterStatus, ListingStatus, NotificationType } from '@prisma/client';

export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth(req);

    const [sentRequests, receivedRequests] = await Promise.all([
      prisma.barterRequest.findMany({
        where: { requesterId: user.id },
        include: {
          requestedListing: { include: { book: true, user: { select: { id: true, name: true, city: true } } } },
          offeredListing: { include: { book: true } },
          responder: { select: { id: true, name: true, city: true, college: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.barterRequest.findMany({
        where: { responderId: user.id },
        include: {
          requestedListing: { include: { book: true } },
          offeredListing: { include: { book: true, user: { select: { id: true, name: true, city: true } } } },
          requester: { select: { id: true, name: true, city: true, college: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    return NextResponse.json({ sentRequests, receivedRequests });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Please sign in to view barter requests' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await requireAuth(req);
    const body = await req.json();
    const validated = barterRequestSchema.parse(body);

    // 1. Fetch requested target listing
    const targetListing = await prisma.listing.findUnique({
      where: { id: validated.requestedListingId },
      include: { book: true, user: true },
    });

    if (!targetListing || targetListing.status !== ListingStatus.ACTIVE) {
      return NextResponse.json({ error: 'Target book listing is not available for exchange' }, { status: 400 });
    }

    if (targetListing.userId === user.id) {
      return NextResponse.json({ error: 'You cannot propose a barter with your own listing' }, { status: 400 });
    }

    // 2. Fetch user's offered listing
    const offeredListing = await prisma.listing.findUnique({
      where: { id: validated.offeredListingId },
      include: { book: true },
    });

    if (!offeredListing || offeredListing.userId !== user.id || offeredListing.status !== ListingStatus.ACTIVE) {
      return NextResponse.json({ error: 'Offered book listing is invalid or not owned by you' }, { status: 400 });
    }

    // 3. Prevent duplicate active request between the same two listings
    const existingActive = await prisma.barterRequest.findFirst({
      where: {
        requesterId: user.id,
        requestedListingId: targetListing.id,
        offeredListingId: offeredListing.id,
        status: { in: [BarterStatus.PENDING, BarterStatus.ACCEPTED, BarterStatus.ARRANGING_HANDOVER] },
      },
    });

    if (existingActive) {
      return NextResponse.json({ error: 'An active barter proposal already exists for these books' }, { status: 409 });
    }

    // 4. Create barter request
    const barterRequest = await prisma.barterRequest.create({
      data: {
        requesterId: user.id,
        responderId: targetListing.userId,
        requestedListingId: targetListing.id,
        offeredListingId: offeredListing.id,
        status: BarterStatus.PENDING,
        meetingNotes: validated.meetingNotes || null,
      },
      include: {
        requestedListing: { include: { book: true } },
        offeredListing: { include: { book: true } },
        responder: { select: { id: true, name: true, email: true } },
      },
    });

    // 5. Notify the listing owner
    await createNotification({
      userId: targetListing.userId,
      type: NotificationType.BARTER_REQUEST,
      title: 'New Barter Proposal!',
      message: `${user.name} proposed exchanging their "${offeredListing.book.title}" for your "${targetListing.book.title}".`,
      link: '/dashboard/barter',
      sendEmailCopy: true,
      emailTo: targetListing.user.email,
    });

    return NextResponse.json(
      { barterRequest, message: 'Barter proposal sent successfully' },
      { status: 201 }
    );
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Please sign in to send a barter request' }, { status: 401 });
    }
    if (error.errors) {
      return NextResponse.json({ error: error.errors[0]?.message || 'Validation error' }, { status: 400 });
    }
    console.error('Barter request error:', error);
    return NextResponse.json({ error: 'Failed to initiate barter request' }, { status: 500 });
  }
}
