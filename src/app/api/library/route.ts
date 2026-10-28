import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth(req);

    const libraryBooks = await prisma.userBook.findMany({
      where: { userId: user.id },
      include: { book: true },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ libraryBooks });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Please sign in to view your library' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await requireAuth(req);
    const body = await req.json();
    const { title, author, isbn, category, condition, isAvailableForExchange, isAvailableForLend, isAvailableForRent, isAvailableForSale, notes } = body;

    if (!title || !author) {
      return NextResponse.json({ error: 'Title and author are required' }, { status: 400 });
    }

    // Find or create canonical book
    let book = await prisma.book.findFirst({
      where: {
        OR: [
          isbn ? { isbn: isbn.trim() } : undefined,
          {
            title: { equals: title.trim(), mode: 'insensitive' },
            author: { equals: author.trim(), mode: 'insensitive' },
          },
        ].filter(Boolean) as any,
      },
    });

    if (!book) {
      book = await prisma.book.create({
        data: {
          title: title.trim(),
          author: author.trim(),
          isbn: isbn?.trim() || null,
          category: category || 'College Textbooks',
        },
      });
    }

    const userBook = await prisma.userBook.upsert({
      where: {
        userId_bookId: {
          userId: user.id,
          bookId: book.id,
        },
      },
      create: {
        userId: user.id,
        bookId: book.id,
        condition: condition || 'GOOD',
        isAvailableForExchange: Boolean(isAvailableForExchange),
        isAvailableForLend: Boolean(isAvailableForLend),
        isAvailableForRent: Boolean(isAvailableForRent),
        isAvailableForSale: Boolean(isAvailableForSale),
        notes: notes || null,
      },
      update: {
        condition: condition || undefined,
        isAvailableForExchange: isAvailableForExchange !== undefined ? Boolean(isAvailableForExchange) : undefined,
        isAvailableForLend: isAvailableForLend !== undefined ? Boolean(isAvailableForLend) : undefined,
        isAvailableForRent: isAvailableForRent !== undefined ? Boolean(isAvailableForRent) : undefined,
        isAvailableForSale: isAvailableForSale !== undefined ? Boolean(isAvailableForSale) : undefined,
        notes: notes !== undefined ? notes : undefined,
      },
      include: { book: true },
    });

    return NextResponse.json({ userBook, message: 'Book saved to your personal library' }, { status: 201 });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Library add error:', error);
    return NextResponse.json({ error: 'Failed to add book to library' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const user = await requireAuth(req);
    const body = await req.json();
    const { id, isAvailableForExchange, isAvailableForLend, isAvailableForRent, isAvailableForSale, condition, notes } = body;

    const existing = await prisma.userBook.findUnique({
      where: { id },
    });

    if (!existing || existing.userId !== user.id) {
      return NextResponse.json({ error: 'Book entry not found or unauthorized' }, { status: 404 });
    }

    const updated = await prisma.userBook.update({
      where: { id },
      data: {
        isAvailableForExchange: isAvailableForExchange !== undefined ? Boolean(isAvailableForExchange) : undefined,
        isAvailableForLend: isAvailableForLend !== undefined ? Boolean(isAvailableForLend) : undefined,
        isAvailableForRent: isAvailableForRent !== undefined ? Boolean(isAvailableForRent) : undefined,
        isAvailableForSale: isAvailableForSale !== undefined ? Boolean(isAvailableForSale) : undefined,
        condition: condition || undefined,
        notes: notes !== undefined ? notes : undefined,
      },
      include: { book: true },
    });

    return NextResponse.json({ userBook: updated, message: 'Library entry updated' });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Failed to update library book' }, { status: 500 });
  }
}
