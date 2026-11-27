export interface Promotion {
  id: string;
  headline: string;
  description: string;
  href: string;
  ctaLabel: string;
  startsAt?: string;
  endsAt?: string;
  terms?: string;
}

// Keep empty until the business supplies an approved, current campaign.
export const promotions: Promotion[] = [];

export function getActivePromotions(now = new Date()): Promotion[] {
  return promotions.filter((promotion) => {
    const startsAt = promotion.startsAt ? new Date(promotion.startsAt) : undefined;
    const endsAt = promotion.endsAt ? new Date(promotion.endsAt) : undefined;
    return (!startsAt || now >= startsAt) && (!endsAt || now <= endsAt);
  });
}
