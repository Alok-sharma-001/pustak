import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';
import { createListingSchema } from '@/lib/validations';
import { ListingStatus, ListingType } from '@prisma/client';

export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth(req);

    const listings = await prisma.listing.findMany({
      where: { userId: user.id },
      include: {
        book: true,
        _count: {
          select: {
            barterRequestsAsRequested: true,
            rentals: true,
            orders: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ listings });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Please sign in to view your listings' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await requireAuth(req);
    const body = await req.json();
    const validated = createListingSchema.parse(body);

    const result = await prisma.$transaction(async (tx) => {
      // 1. Find or create the canonical Book record
      let book = null;
      if (validated.isbn) {
        book = await tx.book.findFirst({
          where: { isbn: validated.isbn.trim() },
        });
      }

      if (!book) {
        book = await tx.book.findFirst({
          where: {
            title: { equals: validated.title.trim(), mode: 'insensitive' },
            author: { equals: validated.author.trim(), mode: 'insensitive' },
          },
        });
      }

      if (!book) {
        book = await tx.book.create({
          data: {
            isbn: validated.isbn?.trim() || null,
            title: validated.title.trim(),
            author: validated.author.trim(),
            edition: validated.edition?.trim() || null,
            publisher: validated.publisher?.trim() || null,
            category: validated.category.trim(),
            subject: validated.subject?.trim() || null,
            language: validated.language || 'English',
            coverImage: validated.coverImage || null,
          },
        });
      }

      // 2. Create the Listing
      const listing = await tx.listing.create({
        data: {
          userId: user.id,
          bookId: book.id,
          listingType: validated.listingType,
          condition: validated.condition,
          description: validated.description,
          askingPrice: validated.askingPrice || null,
          rentalRateDaily: validated.rentalRateDaily || null,
          rentalPeriodDaysMin: validated.rentalPeriodDaysMin || null,
          rentalPeriodDaysMax: validated.rentalPeriodDaysMax || null,
          depositAmount: validated.depositAmount || null,
          city: validated.city,
          state: validated.state,
          pincode: validated.pincode || null,
          images: validated.images,
          status: ListingStatus.ACTIVE,
        },
        include: {
          book: true,
        },
      });

      // 3. Automatically reflect in UserBook personal library
      await tx.userBook.upsert({
        where: {
          userId_bookId: {
            userId: user.id,
            bookId: book.id,
          },
        },
        create: {
          userId: user.id,
          bookId: book.id,
          condition: validated.condition,
          isAvailableForExchange: validated.listingType === ListingType.EXCHANGE,
          isAvailableForRent: validated.listingType === ListingType.RENT,
          isAvailableForSale: validated.listingType === ListingType.SALE,
          isAvailableForLend: validated.listingType === ListingType.FREE_LENDING,
        },
        update: {
          isAvailableForExchange: validated.listingType === ListingType.EXCHANGE ? true : undefined,
          isAvailableForRent: validated.listingType === ListingType.RENT ? true : undefined,
          isAvailableForSale: validated.listingType === ListingType.SALE ? true : undefined,
          isAvailableForLend: validated.listingType === ListingType.FREE_LENDING ? true : undefined,
        },
      });

      // 4. Record audit log
      await tx.auditLog.create({
        data: {
          action: 'CREATE_LISTING',
          entity: 'Listing',
          entityId: listing.id,
          userId: user.id,
          details: { listingType: listing.listingType, bookTitle: book.title },
        },
      });

      return listing;
    });

    return NextResponse.json({ listing: result, message: 'Listing created successfully' }, { status: 201 });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Please sign in to list a book' }, { status: 401 });
    }
    if (error.errors) {
      return NextResponse.json({ error: error.errors[0]?.message || 'Validation failed' }, { status: 400 });
    }
    console.error('Create listing error:', error);
    return NextResponse.json({ error: 'Failed to create listing' }, { status: 500 });
  }
}
