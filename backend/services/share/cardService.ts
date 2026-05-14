/**
 * Share Service
 *
 * Saves a computed personality card to the DB and returns the shareId.
 * This is the ONLY write path to the watch_cards table.
 */

import { prisma } from "@/lib/prisma";
import { StoredPersonality } from "@/types/personality";

const CARD_TTL_DAYS = 365; // Cards expire after 1 year (optional)

export interface SaveCardResult {
  shareId: string;
  shareUrl: string;
}

export async function saveCard(params: {
  platformId: string;
  personality: StoredPersonality;
  recapYear?: number;
  cardTheme?: string;
  baseUrl: string;          // e.g. "https://yourapp.com" — for building shareUrl
}): Promise<SaveCardResult> {
  const { platformId, personality, recapYear, cardTheme, baseUrl } = params;

  const topTitle   = personality.headline?.topTitle ?? "Unknown";
  const topGenre   = personality.headline?.topGenre ?? null;
  const totalHours = personality.estimatedHours ?? 0;

  const title = recapYear
    ? `${recapYear} Wrapped — ${personality.personalityType}`
    : `All-Time Wrapped — ${personality.personalityType}`;

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + CARD_TTL_DAYS);

  const card = await prisma.watchCard.create({
    data: {
      platformId,
      personality:  personality as object,
      title,
      year:         recapYear ?? null,
      totalHours,
      topGenre,
      cardTheme:    cardTheme ?? "dark",
      expiresAt,
    },
  });

  return {
    shareId:  card.shareId,
    shareUrl: `${baseUrl}/result?id=${card.shareId}`,
  };
}

export async function getCard(shareId: string) {
  const card = await prisma.watchCard.findUnique({
    where:   { shareId },
    include: { platform: true },
  });

  if (!card) return null;

  // Check expiry
  if (card.expiresAt && card.expiresAt < new Date()) {
    return null;
  }

  // Increment view count (fire-and-forget, don't block response)
  prisma.watchCard
    .update({ where: { shareId }, data: { viewCount: { increment: 1 } } })
    .catch(() => {/* non-critical */});

  return card;
}

export async function deleteCard(shareId: string): Promise<boolean> {
  try {
    await prisma.watchCard.delete({ where: { shareId } });
    return true;
  } catch {
    return false;
  }
}
