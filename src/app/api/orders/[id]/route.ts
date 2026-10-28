import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';
import { canTransitionOrder } from '@/lib/services/orders';
import { createNotification } from '@/lib/services/notifications';
import { OrderStatus, ListingStatus, NotificationType } from '@prisma/client';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth(req);
    const { id } = params;

    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        listing: { include: { book: true } },
        seller: { select: { id: true, name: true, city: true, email: true } },
        buyer: { select: { id: true, name: true, city: true, email: true } },
        payments: true,
      },
    });

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    if (order.buyerId !== user.id && order.sellerId !== user.id && user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized to view this order' }, { status: 403 });
    }

    return NextResponse.json({ order });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth(req);
    const { id } = params;
    const body = await req.json();
    const { action, trackingNumber, handoverNotes } = body;

    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        listing: { include: { book: true } },
        seller: true,
        buyer: true,
      },
    });

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    const isBuyer = order.buyerId === user.id;
    const isSeller = order.sellerId === user.id;

    if (!isBuyer && !isSeller && user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    let nextStatus: OrderStatus;

    switch (action) {
      case 'CONFIRM':
        if (!isSeller && user.role !== 'ADMIN') {
          return NextResponse.json({ error: 'Only the seller can confirm order dispatch' }, { status: 403 });
        }
        nextStatus = OrderStatus.CONFIRMED;
        break;
      case 'SHIP_OR_HANDOVER':
        if (!isSeller && user.role !== 'ADMIN') {
          return NextResponse.json({ error: 'Only the seller can mark book dispatched' }, { status: 403 });
        }
        nextStatus = OrderStatus.SHIPPED_OR_HANDED_OVER;
        break;
      case 'COMPLETE':
        if (!isBuyer && user.role !== 'ADMIN') {
          return NextResponse.json({ error: 'Only the buyer can confirm receipt and complete order' }, { status: 403 });
        }
        nextStatus = OrderStatus.COMPLETED;
        break;
      case 'CANCEL':
        nextStatus = OrderStatus.CANCELLED;
        break;
      case 'REFUND':
        if (user.role !== 'ADMIN') {
          return NextResponse.json({ error: 'Refunds must be processed by administrator or dispute review' }, { status: 403 });
        }
        nextStatus = OrderStatus.REFUNDED;
        break;
      default:
        return NextResponse.json({ error: `Invalid action "${action}"` }, { status: 400 });
    }

    if (!canTransitionOrder(order.status, nextStatus)) {
      return NextResponse.json(
        { error: `Cannot transition order from ${order.status} to ${nextStatus}` },
        { status: 400 }
      );
    }

    const updated = await prisma.$transaction(async (tx) => {
      const res = await tx.order.update({
        where: { id },
        data: {
          status: nextStatus,
          trackingNumber: trackingNumber || order.trackingNumber,
          handoverNotes: handoverNotes || order.handoverNotes,
          completedAt: nextStatus === OrderStatus.COMPLETED ? new Date() : undefined,
          cancelledAt: nextStatus === OrderStatus.CANCELLED ? new Date() : undefined,
          refundedAt: nextStatus === OrderStatus.REFUNDED ? new Date() : undefined,
        },
      });

      if (nextStatus === OrderStatus.COMPLETED) {
        await tx.listing.update({
          where: { id: order.listingId },
          data: { status: ListingStatus.COMPLETED },
        });
      }

      if (nextStatus === OrderStatus.CANCELLED) {
        await tx.listing.update({
          where: { id: order.listingId },
          data: { status: ListingStatus.ACTIVE },
        });
      }

      return res;
    });

    const targetUserId = isBuyer ? order.sellerId : order.buyerId;
    const targetEmail = isBuyer ? order.seller.email : order.buyer.email;
    await createNotification({
      userId: targetUserId,
      type: NotificationType.ORDER_UPDATE,
      title: `Order Update: ${nextStatus}!`,
      message: `${user.name} marked the order for "${order.listing.book.title}" as ${nextStatus}.`,
      link: '/dashboard/orders',
      sendEmailCopy: true,
      emailTo: targetEmail,
    });

    return NextResponse.json({ order: updated, message: `Order updated to ${nextStatus}` });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Order update error:', error);
    return NextResponse.json({ error: 'Failed to update order' }, { status: 500 });
  }
}
