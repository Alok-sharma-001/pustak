import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';
import { createPaymentOrder } from '@/lib/services/payments';

export async function POST(req: NextRequest) {
  try {
    const user = await requireAuth(req);
    const body = await req.json();
    const { orderId, rentalId } = body;

    if (!orderId && !rentalId) {
      return NextResponse.json({ error: 'Either orderId or rentalId must be specified' }, { status: 400 });
    }

    let amount = 0;

    if (orderId) {
      const order = await prisma.order.findUnique({
        where: { id: orderId },
      });
      if (!order) {
        return NextResponse.json({ error: 'Order not found' }, { status: 404 });
      }
      if (order.buyerId !== user.id) {
        return NextResponse.json({ error: 'Unauthorized to pay for this order' }, { status: 403 });
      }
      amount = order.totalAmount;
    } else if (rentalId) {
      const rental = await prisma.rental.findUnique({
        where: { id: rentalId },
      });
      if (!rental) {
        return NextResponse.json({ error: 'Rental not found' }, { status: 404 });
      }
      if (rental.renterId !== user.id) {
        return NextResponse.json({ error: 'Unauthorized to pay for this rental' }, { status: 403 });
      }
      amount = rental.totalAmount;
    }

    const paymentOrder = await createPaymentOrder({
      amount,
      orderId,
      rentalId,
      userId: user.id,
    });

    return NextResponse.json(paymentOrder);
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Payment order creation error:', error);
    return NextResponse.json({ error: 'Failed to initiate payment' }, { status: 500 });
  }
}
