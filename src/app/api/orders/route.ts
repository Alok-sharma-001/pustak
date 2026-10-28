import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';
import { orderCheckoutSchema } from '@/lib/validations';
import { calculateOrderPricing } from '@/lib/services/orders';
import { createNotification } from '@/lib/services/notifications';
import { OrderStatus, ListingStatus, ListingType, NotificationType } from '@prisma/client';

export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth(req);

    const [ordersAsBuyer, ordersAsSeller] = await Promise.all([
      prisma.order.findMany({
        where: { buyerId: user.id },
        include: {
          listing: { include: { book: true } },
          seller: { select: { id: true, name: true, city: true, email: true } },
          payments: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.order.findMany({
        where: { sellerId: user.id },
        include: {
          listing: { include: { book: true } },
          buyer: { select: { id: true, name: true, city: true, email: true } },
          payments: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    return NextResponse.json({ ordersAsBuyer, ordersAsSeller });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Please sign in to view orders' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await requireAuth(req);
    const body = await req.json();
    const validated = orderCheckoutSchema.parse(body);

    const listing = await prisma.listing.findUnique({
      where: { id: validated.listingId },
      include: { book: true, user: true },
    });

    if (!listing || listing.status !== ListingStatus.ACTIVE) {
      return NextResponse.json({ error: 'Book listing is no longer available for purchase' }, { status: 400 });
    }

    if (listing.listingType !== ListingType.SALE || !listing.askingPrice) {
      return NextResponse.json({ error: 'This listing is not offered for sale' }, { status: 400 });
    }

    if (listing.userId === user.id) {
      return NextResponse.json({ error: 'You cannot purchase your own book listing' }, { status: 400 });
    }

    const pricing = calculateOrderPricing(listing.askingPrice);

    const order = await prisma.order.create({
      data: {
        buyerId: user.id,
        sellerId: listing.userId,
        listingId: listing.id,
        itemPrice: pricing.itemPrice,
        platformFee: pricing.platformFee,
        totalAmount: pricing.totalAmount,
        shippingAddress: validated.shippingAddress,
        status: OrderStatus.PENDING,
      },
      include: {
        listing: { include: { book: true } },
      },
    });

    // Notify seller
    await createNotification({
      userId: listing.userId,
      type: NotificationType.ORDER_UPDATE,
      title: 'New Book Purchase Order!',
      message: `${user.name} placed an order for your "${listing.book.title}". Total: ₹${pricing.totalAmount}.`,
      link: '/dashboard/orders',
      sendEmailCopy: true,
      emailTo: listing.user.email,
    });

    return NextResponse.json({ order, message: 'Order created successfully' }, { status: 201 });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Please sign in to buy books' }, { status: 401 });
    }
    if (error.errors) {
      return NextResponse.json({ error: error.errors[0]?.message || 'Validation error' }, { status: 400 });
    }
    console.error('Order creation error:', error);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}
