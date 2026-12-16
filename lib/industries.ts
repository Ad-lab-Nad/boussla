// The one-tap "what's your field?" answer (User.industry), asked on the
// dashboard and broken down in the back office. Order = display order.
export const INDUSTRIES = [
  { key: "FOOD", emoji: "🍽️" },
  { key: "CRAFTS", emoji: "🎁" },
  { key: "TEXTILE", emoji: "🧵" },
  { key: "FASHION", emoji: "👗" },
  { key: "BEAUTY", emoji: "🌸" },
  { key: "SERVICES", emoji: "🛠️" },
  { key: "OTHER", emoji: "🛒" },
] as const;

// What a service business is asked instead (accounts that picked "Des
// services" at signup, User.activityType = SERVICES).
export const SERVICE_INDUSTRIES = [
  { key: "COACHING", emoji: "🎯" },
  { key: "MARKETING", emoji: "📣" },
  { key: "ARCHITECTURE", emoji: "📐" },
  { key: "CONSULTING", emoji: "💼" },
  { key: "IT", emoji: "💻" },
  { key: "WELLNESS", emoji: "💆" },
  { key: "TRADES", emoji: "🔧" },
  { key: "EVENTS", emoji: "🎉" },
  { key: "SERVICES_OTHER", emoji: "🛠️" },
] as const;

/** The list shown to an account, by its activity type. */
export function industriesFor(activityType: string | null | undefined) {
  return activityType === "SERVICES" ? SERVICE_INDUSTRIES : INDUSTRIES;
}

export const ALL_INDUSTRIES = [...INDUSTRIES, ...SERVICE_INDUSTRIES] as const;

export type IndustryKey = (typeof ALL_INDUSTRIES)[number]["key"];

/** A stored value as one of the keys — including the free text the old
 * signup form collected ("Alimentaire"); null = not answered yet. */
export function normalizeIndustry(value: string | null | undefined): IndustryKey | null {
  if (!value) return null;
  if (ALL_INDUSTRIES.some((i) => i.key === value)) return value as IndustryKey;
  if (/aliment/i.test(value)) return "FOOD";
  return "OTHER";
}
