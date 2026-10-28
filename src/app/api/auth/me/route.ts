import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  const session = await getCurrentUser(req);
  if (!session) {
    return NextResponse.json({ user: null }, { status: 200 });
  }

  const user = await prisma.user.findUnique({
    where: { id: session.id },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      city: true,
      state: true,
      college: true,
      examFocus: true,
      avatarUrl: true,
      _count: {
        select: {
          listings: true,
          initiatedBarters: true,
          receivedBarters: true,
          rentals: true,
          ordersAsBuyer: true,
        },
      },
    },
  });

  return NextResponse.json({ user });
}
