import type { BillingInterval, SubscriptionTier } from "@prisma/client";

// Flux sells ONE offer: the full product, formerly "Palier 2" (39 DT/month,
// 390 DT/year = 2 months free). The PALIER_1 entry is a leftover of the
// two-tier model — nothing sells it and no account uses it; it stays only
// because SubscriptionTier is still a database enum.
// Pure data, no server imports — safe to use from Client Components (e.g.
// the signup form's tier picker). lib/subscription.ts re-exports these.
export const TIER_PRICING: Record<SubscriptionTier, { monthly: number; annual: number }> = {
  PALIER_1: { monthly: 19, annual: 190 },
  PALIER_2: { monthly: 39, annual: 390 },
};

export function priceFor(tier: SubscriptionTier, interval: BillingInterval): number {
  return interval === "ANNUAL" ? TIER_PRICING[tier].annual : TIER_PRICING[tier].monthly;
}
