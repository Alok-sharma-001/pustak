import { prisma } from '../prisma';
import { BarterStatus, ListingStatus, ListingType } from '@prisma/client';

export interface BarterMatchResult {
  matchType: 'RECIPROCAL' | 'ONE_WAY';
  matchScore: number; // 0 to 100
  targetListing: {
    id: string;
    title: string;
    author: string;
    isbn: string | null;
    condition: string;
    city: string;
    state: string;
    coverImage: string | null;
    owner: {
      id: string;
      name: string;
      college: string | null;
      city: string | null;
    };
  };
  matchedWantedBook: {
    id: string;
    title: string;
    author: string | null;
    isbn: string | null;
  };
  reciprocalListing?: {
    id: string;
    title: string;
    author: string;
  };
  matchReasons: string[];
}

/**
 * Deterministic Barter Matching Engine
 * Evaluates wanted books against active exchange listings
 */
export async function findBarterMatchesForUser(userId: string): Promise<BarterMatchResult[]> {
  // 1. Fetch user's active wanted books with city
  const userWantedBooks = await prisma.wantedBook.findMany({
    where: { userId },
    include: {
      user: {
        select: {
          city: true,
        },
      },
    },
  });

  if (userWantedBooks.length === 0) {
    return [];
  }

  // 2. Fetch user's active exchange listings (what the user can offer in return)
  const userOfferings = await prisma.listing.findMany({
    where: {
      userId,
      status: ListingStatus.ACTIVE,
      listingType: { in: [ListingType.EXCHANGE, ListingType.FREE_LENDING] },
    },
    include: {
      book: true,
    },
  });

  // 3. Fetch candidate listings from OTHER users
  const candidateListings = await prisma.listing.findMany({
    where: {
      userId: { not: userId },
      status: ListingStatus.ACTIVE,
      listingType: { in: [ListingType.EXCHANGE, ListingType.FREE_LENDING] },
    },
    include: {
      book: true,
      user: {
        select: {
          id: true,
          name: true,
          college: true,
          city: true,
          wantedBooks: true,
        },
      },
    },
  });

  const matches: BarterMatchResult[] = [];

  for (const wanted of userWantedBooks) {
    const cleanWantedTitle = wanted.title.toLowerCase().trim();
    const cleanWantedAuthor = wanted.author?.toLowerCase().trim() || '';
    const cleanWantedIsbn = wanted.isbn?.replace(/[-\s]/g, '') || '';

    for (const candidate of candidateListings) {
      let score = 0;
      const reasons: string[] = [];

      const candidateIsbn = candidate.book.isbn?.replace(/[-\s]/g, '') || '';
      const candidateTitle = candidate.book.title.toLowerCase().trim();
      const candidateAuthor = candidate.book.author.toLowerCase().trim();

      // Check 1: ISBN match (highest confidence)
      if (cleanWantedIsbn && candidateIsbn && cleanWantedIsbn === candidateIsbn) {
        score += 60;
        reasons.push('Exact ISBN Match');
      } else if (candidateTitle.includes(cleanWantedTitle) || cleanWantedTitle.includes(candidateTitle)) {
        score += 40;
        reasons.push('Title Match');
      }

      // Check 2: Author match
      if (cleanWantedAuthor && candidateAuthor.includes(cleanWantedAuthor)) {
        score += 20;
        reasons.push(`Author Match (${candidate.book.author})`);
      }

      // If there's no title or ISBN match, skip
      if (score === 0) continue;

      // Check 3: Same city bonus (convenient physical handover)
      if (wanted.user?.city && candidate.city && wanted.user.city.toLowerCase() === candidate.city.toLowerCase()) {
        score += 10;
        reasons.push(`Local in ${candidate.city}`);
      }

      // Check 4: Reciprocal Match! Does the other user want something this user offers?
      let reciprocalListing: { id: string; title: string; author: string } | undefined;
      const otherUserWantedList = candidate.user.wantedBooks || [];

      for (const otherWanted of otherUserWantedList) {
        const otherWantedIsbn = otherWanted.isbn?.replace(/[-\s]/g, '') || '';
        const otherWantedTitle = otherWanted.title.toLowerCase().trim();

        const matchingOffering = userOfferings.find((offering) => {
          const offeringIsbn = offering.book.isbn?.replace(/[-\s]/g, '') || '';
          const offeringTitle = offering.book.title.toLowerCase().trim();

          if (otherWantedIsbn && offeringIsbn && otherWantedIsbn === offeringIsbn) return true;
          return offeringTitle.includes(otherWantedTitle) || otherWantedTitle.includes(offeringTitle);
        });

        if (matchingOffering) {
          score += 30;
          reasons.unshift(`🌟 Reciprocal Swap: ${candidate.user.name} wants your "${matchingOffering.book.title}"`);
          reciprocalListing = {
            id: matchingOffering.id,
            title: matchingOffering.book.title,
            author: matchingOffering.book.author,
          };
          break;
        }
      }

      matches.push({
        matchType: reciprocalListing ? 'RECIPROCAL' : 'ONE_WAY',
        matchScore: Math.min(score, 100),
        targetListing: {
          id: candidate.id,
          title: candidate.book.title,
          author: candidate.book.author,
          isbn: candidate.book.isbn,
          condition: candidate.condition,
          city: candidate.city,
          state: candidate.state,
          coverImage: candidate.book.coverImage || candidate.images[0] || null,
          owner: {
            id: candidate.user.id,
            name: candidate.user.name,
            college: candidate.user.college,
            city: candidate.user.city,
          },
        },
        matchedWantedBook: {
          id: wanted.id,
          title: wanted.title,
          author: wanted.author,
          isbn: wanted.isbn,
        },
        reciprocalListing,
        matchReasons: reasons,
      });
    }
  }

  // Sort: Reciprocal first, then by match score descending
  return matches.sort((a, b) => {
    if (a.matchType === 'RECIPROCAL' && b.matchType !== 'RECIPROCAL') return -1;
    if (b.matchType === 'RECIPROCAL' && a.matchType !== 'RECIPROCAL') return 1;
    return b.matchScore - a.matchScore;
  });
}

/**
 * Barter Request State Machine Transitions
 */
const VALID_BARTER_TRANSITIONS: Record<BarterStatus, BarterStatus[]> = {
  PENDING: [BarterStatus.ACCEPTED, BarterStatus.DECLINED, BarterStatus.CANCELLED],
  ACCEPTED: [BarterStatus.ARRANGING_HANDOVER, BarterStatus.CANCELLED, BarterStatus.DISPUTED],
  DECLINED: [],
  ARRANGING_HANDOVER: [BarterStatus.IN_PROGRESS, BarterStatus.CANCELLED, BarterStatus.DISPUTED],
  IN_PROGRESS: [BarterStatus.COMPLETED, BarterStatus.CANCELLED, BarterStatus.DISPUTED],
  COMPLETED: [BarterStatus.DISPUTED],
  CANCELLED: [],
  DISPUTED: [BarterStatus.COMPLETED, BarterStatus.CANCELLED],
};

export function canTransitionBarter(from: BarterStatus, to: BarterStatus): boolean {
  return VALID_BARTER_TRANSITIONS[from]?.includes(to) ?? false;
}
