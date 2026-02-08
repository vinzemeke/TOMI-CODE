import type { Vibe, Season, StyleGuide } from '../data/types';
import { STYLE_GUIDE_LOGIC } from '../data/styleGuideData';

export function findStyleGuide(
  vibe: Vibe | null,
  season: Season | null
): StyleGuide | null {
  if (!vibe || !season) {
    return null;
  }

  // First, try exact match
  const exactMatch = STYLE_GUIDE_LOGIC.find(
    (guide) => guide.vibe === vibe && guide.season === season
  );

  if (exactMatch) {
    return exactMatch;
  }

  // Fallback: try to find a "Year-round" match for the vibe
  const yearRoundMatch = STYLE_GUIDE_LOGIC.find(
    (guide) => guide.vibe === vibe && guide.season === 'Year-round'
  );

  if (yearRoundMatch) {
    return yearRoundMatch;
  }

  // Final fallback: return first match for the vibe
  const vibeMatch = STYLE_GUIDE_LOGIC.find((guide) => guide.vibe === vibe);
  return vibeMatch || null;
}
