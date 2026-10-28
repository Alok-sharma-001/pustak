import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    const listing = await prisma.listing.findUnique({
      where: { id },
      include: {
        book: true,
        user: {
          select: {
            id: true,
            name: true,
            city: true,
            state: true,
            college: true,
            examFocus: true,
            avatarUrl: true,
            createdAt: true,
            _count: {
              select: {
                listings: true,
                reviewsReceived: true,
              },
            },
          },
        },
      },
    });

    if (!listing) {
      return NextResponse.json({ error: 'Book listing not found' }, { status: 404 });
    }

    // Increment view count asynchronously
    await prisma.listing.update({
      where: { id },
      data: { viewCount: { increment: 1 } },
    }).catch(() => {});

    // Fetch related books in the same category
    const relatedListings = await prisma.listing.findMany({
      where: {
        id: { not: id },
        status: 'ACTIVE',
        book: { category: listing.book.category },
      },
      include: { book: true, user: { select: { name: true, city: true } } },
      take: 4,
    });

    return NextResponse.json({ listing, relatedListings });
  } catch (error) {
    console.error('Error fetching listing:', error);
    return NextResponse.json({ error: 'Failed to retrieve book listing' }, { status: 500 });
  }
}
