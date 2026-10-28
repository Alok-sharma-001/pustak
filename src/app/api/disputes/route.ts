import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';
import { DisputeStatus, Role } from '@prisma/client';

export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth(req);

    const where = user.role === Role.ADMIN
      ? {}
      : { OR: [{ initiatorId: user.id }, { respondentId: user.id }] };

    const disputes = await prisma.dispute.findMany({
      where,
      include: {
        initiator: { select: { id: true, name: true, email: true } },
        respondent: { select: { id: true, name: true, email: true } },
        rental: { include: { listing: { include: { book: true } } } },
        barter: { include: { requestedListing: { include: { book: true } } } },
        order: { include: { listing: { include: { book: true } } } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ disputes });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await requireAuth(req);
    const body = await req.json();
    const { rentalId, barterId, orderId, respondentId, reason, details, evidenceUrls } = body;

    if (!reason || !details || !respondentId) {
      return NextResponse.json({ error: 'Reason, details, and respondent are required' }, { status: 400 });
    }

    const dispute = await prisma.dispute.create({
      data: {
        initiatorId: user.id,
        respondentId,
        rentalId: rentalId || null,
        barterId: barterId || null,
        orderId: orderId || null,
        reason,
        details,
        evidenceUrls: evidenceUrls || [],
        status: DisputeStatus.OPEN,
      },
    });

    return NextResponse.json({ dispute, message: 'Dispute submitted. An administrator will review your evidence.' }, { status: 201 });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Dispute error:', error);
    return NextResponse.json({ error: 'Failed to create dispute' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const user = await requireAuth(req);
    if (user.role !== Role.ADMIN) {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const body = await req.json();
    const { id, status, resolution } = body;

    const updated = await prisma.dispute.update({
      where: { id },
      data: {
        status: status as DisputeStatus,
        resolution: resolution || undefined,
        resolvedBy: user.name,
      },
    });

    return NextResponse.json({ dispute: updated, message: 'Dispute resolved' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to update dispute' }, { status: 500 });
  }
}
