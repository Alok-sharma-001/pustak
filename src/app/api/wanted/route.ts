import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';
import { wantedBookSchema } from '@/lib/validations';

export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth(req);

    const wantedBooks = await prisma.wantedBook.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ wantedBooks });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Please sign in to view your wishlist' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await requireAuth(req);
    const body = await req.json();
    const validated = wantedBookSchema.parse(body);

    const wantedBook = await prisma.wantedBook.create({
      data: {
        userId: user.id,
        title: validated.title.trim(),
        author: validated.author?.trim() || null,
        isbn: validated.isbn?.trim() || null,
        subject: validated.subject?.trim() || null,
        preferredCondition: validated.preferredCondition || null,
        preferredTransactionType: validated.preferredTransactionType || null,
        minEdition: validated.minEdition?.trim() || null,
      },
    });

    return NextResponse.json(
      { wantedBook, message: 'Wanted book added. Our barter matching engine will now search for swaps.' },
      { status: 201 }
    );
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (error.errors) {
      return NextResponse.json({ error: error.errors[0]?.message || 'Validation error' }, { status: 400 });
    }
    console.error('Wanted book add error:', error);
    return NextResponse.json({ error: 'Failed to add wanted book' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const user = await requireAuth(req);
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    const existing = await prisma.wantedBook.findUnique({
      where: { id },
    });

    if (!existing || existing.userId !== user.id) {
      return NextResponse.json({ error: 'Wanted book entry not found or unauthorized' }, { status: 404 });
    }

    await prisma.wantedBook.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'Wanted book removed' });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Failed to remove wanted book' }, { status: 500 });
  }
}
