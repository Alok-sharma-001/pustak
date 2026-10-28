import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';
import { createReportSchema } from '@/lib/validations';
import { ReportStatus, Role } from '@prisma/client';

export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth(req);
    if (user.role !== Role.ADMIN) {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const reports = await prisma.report.findMany({
      include: {
        reporter: { select: { id: true, name: true, email: true } },
        reportedListing: { include: { book: true } },
        reportedUser: { select: { id: true, name: true, email: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ reports });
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
    const validated = createReportSchema.parse(body);

    if (!validated.reportedListingId && !validated.reportedUserId) {
      return NextResponse.json({ error: 'Specify either reportedListingId or reportedUserId' }, { status: 400 });
    }

    const report = await prisma.report.create({
      data: {
        reporterId: user.id,
        reportedListingId: validated.reportedListingId || null,
        reportedUserId: validated.reportedUserId || null,
        reason: validated.reason,
        details: validated.details,
        status: ReportStatus.PENDING,
      },
    });

    return NextResponse.json({ report, message: 'Report submitted. Our moderation team will investigate.' }, { status: 201 });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Please sign in to report' }, { status: 401 });
    }
    if (error.errors) {
      return NextResponse.json({ error: error.errors[0]?.message || 'Validation error' }, { status: 400 });
    }
    console.error('Report submission error:', error);
    return NextResponse.json({ error: 'Failed to submit report' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const user = await requireAuth(req);
    if (user.role !== Role.ADMIN) {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const body = await req.json();
    const { id, status, moderatorNotes } = body;

    const updated = await prisma.report.update({
      where: { id },
      data: {
        status: status as ReportStatus,
        moderatorNotes: moderatorNotes || undefined,
      },
    });

    return NextResponse.json({ report: updated, message: 'Report status updated' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to update report' }, { status: 500 });
  }
}
