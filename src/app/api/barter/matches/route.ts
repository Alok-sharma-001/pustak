import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { findBarterMatchesForUser } from '@/lib/services/barter';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth(req);
    const matches = await findBarterMatchesForUser(user.id);
    return NextResponse.json({ matches });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Please sign in to view barter matches' }, { status: 401 });
    }
    console.error('Barter match error:', error);
    return NextResponse.json({ error: 'Failed to discover barter matches' }, { status: 500 });
  }
}
