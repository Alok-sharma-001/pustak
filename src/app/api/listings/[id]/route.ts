import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth, assertCanAccessResource } from '@/lib/auth';
import { ListingStatus } from '@prisma/client';

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth(req);
    const { id } = params;

    const listing = await prisma.listing.findUnique({
      where: { id },
    });

    if (!listing) {
      return NextResponse.json({ error: 'Listing not found' }, { status: 404 });
    }

    assertCanAccessResource(user, listing.userId);

    const body = await req.json();
    const updated = await prisma.listing.update({
      where: { id },
      data: {
        status: body.status as ListingStatus || undefined,
        description: body.description || undefined,
        askingPrice: body.askingPrice !== undefined ? body.askingPrice : undefined,
        rentalRateDaily: body.rentalRateDaily !== undefined ? body.rentalRateDaily : undefined,
      },
      include: { book: true },
    });

    return NextResponse.json({ listing: updated, message: 'Listing updated successfully' });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (error.message === 'FORBIDDEN_ACCESS_DENIED') {
      return NextResponse.json({ error: 'You are not authorized to modify this listing' }, { status: 403 });
    }
    return NextResponse.json({ error: 'Failed to update listing' }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth(req);
    const { id } = params;

    const listing = await prisma.listing.findUnique({
      where: { id },
    });

    if (!listing) {
      return NextResponse.json({ error: 'Listing not found' }, { status: 404 });
    }

    assertCanAccessResource(user, listing.userId);

    await prisma.listing.update({
      where: { id },
      data: { status: ListingStatus.ARCHIVED },
    });

    return NextResponse.json({ message: 'Listing archived successfully' });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (error.message === 'FORBIDDEN_ACCESS_DENIED') {
      return NextResponse.json({ error: 'You are not authorized to delete this listing' }, { status: 403 });
    }
    return NextResponse.json({ error: 'Failed to delete listing' }, { status: 500 });
  }
}
