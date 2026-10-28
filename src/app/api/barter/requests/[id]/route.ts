import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';
import { canTransitionBarter } from '@/lib/services/barter';
import { createNotification } from '@/lib/services/notifications';
import { BarterStatus, ListingStatus, NotificationType } from '@prisma/client';

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth(req);
    const { id } = params;
    const body = await req.json();
    const { action, notes, reason } = body;

    const barter = await prisma.barterRequest.findUnique({
      where: { id },
      include: {
        requestedListing: { include: { book: true } },
        offeredListing: { include: { book: true } },
        requester: { select: { id: true, name: true, email: true } },
        responder: { select: { id: true, name: true, email: true } },
      },
    });

    if (!barter) {
      return NextResponse.json({ error: 'Barter request not found' }, { status: 404 });
    }

    const isRequester = barter.requesterId === user.id;
    const isResponder = barter.responderId === user.id;

    if (!isRequester && !isResponder && user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'You are not authorized to update this exchange' }, { status: 403 });
    }

    let nextStatus: BarterStatus;

    switch (action) {
      case 'ACCEPT':
        if (!isResponder && user.role !== 'ADMIN') {
          return NextResponse.json({ error: 'Only the requested listing owner can accept this proposal' }, { status: 403 });
        }
        nextStatus = BarterStatus.ACCEPTED;
        break;
      case 'DECLINE':
        if (!isResponder && user.role !== 'ADMIN') {
          return NextResponse.json({ error: 'Only the requested listing owner can decline this proposal' }, { status: 403 });
        }
        nextStatus = BarterStatus.DECLINED;
        break;
      case 'ARRANGE_HANDOVER':
        nextStatus = BarterStatus.ARRANGING_HANDOVER;
        break;
      case 'MARK_IN_PROGRESS':
        nextStatus = BarterStatus.IN_PROGRESS;
        break;
      case 'COMPLETE':
        nextStatus = BarterStatus.COMPLETED;
        break;
      case 'CANCEL':
        nextStatus = BarterStatus.CANCELLED;
        break;
      case 'DISPUTE':
        nextStatus = BarterStatus.DISPUTED;
        break;
      default:
        return NextResponse.json({ error: `Invalid action "${action}"` }, { status: 400 });
    }

    if (!canTransitionBarter(barter.status, nextStatus)) {
      return NextResponse.json(
        { error: `Cannot transition barter from ${barter.status} to ${nextStatus}` },
        { status: 400 }
      );
    }

    const updated = await prisma.$transaction(async (tx) => {
      const res = await tx.barterRequest.update({
        where: { id },
        data: {
          status: nextStatus,
          meetingNotes: notes || barter.meetingNotes,
          cancellationReason: reason || undefined,
          completedAt: nextStatus === BarterStatus.COMPLETED ? new Date() : undefined,
          cancelledAt: nextStatus === BarterStatus.CANCELLED ? new Date() : undefined,
        },
      });

      // If exchange completed, mark both books as COMPLETED
      if (nextStatus === BarterStatus.COMPLETED) {
        await tx.listing.update({
          where: { id: barter.requestedListingId },
          data: { status: ListingStatus.COMPLETED },
        });
        await tx.listing.update({
          where: { id: barter.offeredListingId },
          data: { status: ListingStatus.COMPLETED },
        });
      }

      // If accepted, reserve both books
      if (nextStatus === BarterStatus.ACCEPTED) {
        await tx.listing.update({
          where: { id: barter.requestedListingId },
          data: { status: ListingStatus.COMMITTED },
        });
        await tx.listing.update({
          where: { id: barter.offeredListingId },
          data: { status: ListingStatus.COMMITTED },
        });
      }

      // If cancelled or declined from accepted, restore listings to ACTIVE
      if (
        (nextStatus === BarterStatus.CANCELLED || nextStatus === BarterStatus.DECLINED) &&
        barter.status === BarterStatus.ACCEPTED
      ) {
        await tx.listing.update({
          where: { id: barter.requestedListingId },
          data: { status: ListingStatus.ACTIVE },
        });
        await tx.listing.update({
          where: { id: barter.offeredListingId },
          data: { status: ListingStatus.ACTIVE },
        });
      }

      return res;
    });

    // Send notification to the other party
    const targetUserId = isRequester ? barter.responderId : barter.requesterId;
    const targetEmail = isRequester ? barter.responder.email : barter.requester.email;
    await createNotification({
      userId: targetUserId,
      type: NotificationType.BARTER_UPDATE,
      title: `Barter Exchange ${nextStatus}!`,
      message: `${user.name} updated the exchange status to ${nextStatus}.`,
      link: '/dashboard/barter',
      sendEmailCopy: true,
      emailTo: targetEmail,
    });

    return NextResponse.json({ barter: updated, message: `Barter updated to ${nextStatus}` });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Barter update error:', error);
    return NextResponse.json({ error: 'Failed to update barter' }, { status: 500 });
  }
}
