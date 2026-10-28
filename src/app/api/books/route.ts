import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ListingStatus, ListingType, BookCondition, Prisma } from '@prisma/client';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get('q')?.trim() || '';
    const category = searchParams.get('category')?.trim();
    const type = searchParams.get('type') as ListingType | null;
    const condition = searchParams.get('condition') as BookCondition | null;
    const city = searchParams.get('city')?.trim();
    const minPrice = searchParams.get('minPrice') ? parseFloat(searchParams.get('minPrice')!) : undefined;
    const maxPrice = searchParams.get('maxPrice') ? parseFloat(searchParams.get('maxPrice')!) : undefined;
    const sort = searchParams.get('sort') || 'recent';
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10));
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get('limit') || '12', 10)));
    const skip = (page - 1) * limit;

    const where: Prisma.ListingWhereInput = {
      status: ListingStatus.ACTIVE,
    };

    if (category) {
      where.book = {
        category: { equals: category, mode: 'insensitive' },
      };
    }

    if (type) {
      where.listingType = type;
    }

    if (condition) {
      where.condition = condition;
    }

    if (city) {
      where.city = { contains: city, mode: 'insensitive' };
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      where.OR = [
        {
          askingPrice: {
            gte: minPrice,
            lte: maxPrice,
          },
        },
        {
          rentalRateDaily: {
            gte: minPrice,
            lte: maxPrice,
          },
        },
      ];
    }

    if (q) {
      where.AND = [
        {
          OR: [
            { book: { title: { contains: q, mode: 'insensitive' } } },
            { book: { author: { contains: q, mode: 'insensitive' } } },
            { book: { isbn: { contains: q, mode: 'insensitive' } } },
            { book: { subject: { contains: q, mode: 'insensitive' } } },
            { description: { contains: q, mode: 'insensitive' } },
          ],
        },
      ];
    }

    let orderBy: Prisma.ListingOrderByWithRelationInput = { createdAt: 'desc' };
    if (sort === 'price_asc') {
      orderBy = { askingPrice: 'asc' };
    } else if (sort === 'price_desc') {
      orderBy = { askingPrice: 'desc' };
    }

    const [listings, total] = await Promise.all([
      prisma.listing.findMany({
        where,
        include: {
          book: true,
          user: {
            select: {
              id: true,
              name: true,
              city: true,
              state: true,
              college: true,
              avatarUrl: true,
            },
          },
        },
        orderBy,
        skip,
        take: limit,
      }),
      prisma.listing.count({ where }),
    ]);

    return NextResponse.json({
      listings,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Books query error:', error);
    return NextResponse.json({ error: 'Failed to search books' }, { status: 500 });
  }
}
