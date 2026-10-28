import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';
import { canTransitionRental } from '@/lib/services/rentals';
import { createNotification } from '@/lib/services/notifications';
import { RentalStatus, NotificationType } from '@prisma/client';

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth(req);
    const { id } = params;
    const body = await req.json();
    const { action, deductionAmount, deductionReason } = body;

    const rental = await prisma.rental.findUnique({
      where: { id },
      include: {
        listing: { include: { book: true, user: true } },
        renter: true,
      },
    });

    if (!rental) {
      return NextResponse.json({ error: 'Rental not found' }, { status: 404 });
    }

    const isRenter = rental.renterId === user.id;
    const isOwner = rental.listing.userId === user.id;

    if (!isRenter && !isOwner && user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized to modify this rental' }, { status: 403 });
    }

    let nextStatus: RentalStatus;

    switch (action) {
      case 'APPROVE':
        if (!isOwner && user.role !== 'ADMIN') {
          return NextResponse.json({ error: 'Only the book owner can approve rental' }, { status: 403 });
        }
        nextStatus = RentalStatus.APPROVED;
        break;
      case 'CONFIRM_HANDOVER':
        nextStatus = RentalStatus.ACTIVE;
        break;
      case 'REQUEST_RETURN':
        if (!isRenter && user.role !== 'ADMIN') {
          return NextResponse.json({ error: 'Only renter can initiate return request' }, { status: 403 });
        }
        nextStatus = RentalStatus.RETURN_REQUESTED;
        break;
      case 'CONFIRM_RETURN':
        if (!isOwner && user.role !== 'ADMIN') {
          return NextResponse.json({ error: 'Only book owner can confirm book return receipt' }, { status: 403 });
        }
        nextStatus = RentalStatus.RETURNED;
        break;
      case 'SETTLE_DEPOSIT':
        if (!isOwner && user.role !== 'ADMIN') {
          return NextResponse.json({ error: 'Only book owner can settle deposit' }, { status: 403 });
        }
        nextStatus = RentalStatus.DEPOSIT_SETTLED;
        break;
      case 'CANCEL':
        nextStatus = RentalStatus.CANCELLED;
        break;
      case 'DISPUTE':
        nextStatus = RentalStatus.DISPUTED;
        break;
      default:
        return NextResponse.json({ error: `Invalid action "${action}"` }, { status: 400 });
    }

    if (!canTransitionRental(rental.status, nextStatus)) {
      return NextResponse.json(
        { error: `Cannot transition rental from ${rental.status} to ${nextStatus}` },
        { status: 400 }
      );
    }

    let depositDeducted = rental.depositDeductedAmount || 0;
    let depositRefunded = rental.depositRefundedAmount || 0;

    if (nextStatus === RentalStatus.DEPOSIT_SETTLED) {
      const deduction = Math.max(0, Math.min(rental.depositAmount, deductionAmount || 0));
      depositDeducted = deduction;
      depositRefunded = rental.depositAmount - deduction;
    }

    const updated = await prisma.rental.update({
      where: { id },
      data: {
        status: nextStatus,
        handoverConfirmedAt: nextStatus === RentalStatus.ACTIVE ? new Date() : undefined,
        returnConfirmedAt: nextStatus === RentalStatus.RETURNED ? new Date() : undefined,
        depositDeductedAmount: nextStatus === RentalStatus.DEPOSIT_SETTLED ? depositDeducted : undefined,
        depositRefundedAmount: nextStatus === RentalStatus.DEPOSIT_SETTLED ? depositRefunded : undefined,
        deductionReason: deductionReason || undefined,
      },
      include: {
        listing: { include: { book: true } },
      },
    });

    // Notify the other party
    const targetUserId = isRenter ? rental.listing.userId : rental.renterId;
    const targetEmail = isRenter ? rental.listing.user.email : rental.renter.email;
    await createNotification({
      userId: targetUserId,
      type: NotificationType.RENTAL_UPDATE,
      title: `Rental ${nextStatus}!`,
      message: `${user.name} marked the rental of "${rental.listing.book.title}" as ${nextStatus}.`,
      link: '/dashboard/rentals',
      sendEmailCopy: true,
      emailTo: targetEmail,
    });

    return NextResponse.json({ rental: updated, message: `Rental status updated to ${nextStatus}` });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Rental update error:', error);
    return NextResponse.json({ error: 'Failed to update rental' }, { status: 500 });
  }
}
