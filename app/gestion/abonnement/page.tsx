import { Check } from "lucide-react";
import { getCurrentUser } from "@/lib/current-user";
import { getOrCreateSubscription, TIER_PRICING } from "@/lib/subscription";
import { chooseBillingPlan } from "@/lib/subscription-actions";
import { hasActiveAccess } from "@/lib/subscription-access";
import { getGestionT } from "@/lib/i18n/gestion";
import type { TFunction } from "@/lib/i18n/translate";
import type { Locale } from "@/lib/i18n/config";

const DATE_LOCALE: Record<Locale, string> = { fr: "fr-FR", ar: "ar-TN", en: "en-US" };

function formatDate(d: Date, locale: Locale) {
  return d.toLocaleDateString(DATE_LOCALE[locale], { day: "numeric", month: "long", year: "numeric" });
}

function monthsOffered(monthly: number, annual: number) {
  return Math.round((monthly * 12 - annual) / monthly);
}

// The one and only Flux offer. The database still has a tier column (legacy
// from the two-palier model) — every account is PALIER_2, which is the full
// product.
function offerFeatures(t: TFunction) {
  return [1, 2, 3, 4, 5, 6, 7, 8].map((n) => t(`gestion.abonnement.offerFeature${n}`));
}

export default async function AbonnementPage() {
  const { t, locale } = await getGestionT();
  const user = await getCurrentUser();
  const subscription = await getOrCreateSubscription(user.id);

  const now = new Date();
  const isTrialing = subscription.status === "TRIALING";
  const isActive = hasActiveAccess(subscription, now);
  const isPaying = subscription.status === "ACTIVE" && isActive;
  const isLapsed = subscription.status === "ACTIVE" && !isActive;
  const trialEnded = isTrialing && !isActive;
  // A trial's billingInterval starts null — once set, the user has picked a
  // plan (chooseBillingPlan) that's waiting on the admin to record payment.
  const hasPendingChoice = !isPaying && subscription.billingInterval !== null;
  const intervalLabel = (interval: string | null) =>
    interval === "ANNUAL" ? t("gestion.abonnement.annual") : t("gestion.abonnement.monthly");
  const daysLeft =
    isTrialing && subscription.currentPeriodEnd
      ? Math.max(
          0,
          Math.ceil((subscription.currentPeriodEnd.getTime() - now.getTime()) / 86_400_000)
        )
      : null;

  return (
    <>
      {trialEnded && (
        <div className="g-trial-banner">
          <span>{t("gestion.abonnement.trialEnded")}</span>
        </div>
      )}

      {isLapsed && subscription.currentPeriodEnd && (
        <div className="g-trial-banner">
          <span>
            {t("gestion.abonnement.paidEnded", { date: formatDate(subscription.currentPeriodEnd, locale) })}
          </span>
        </div>
      )}

      {isTrialing && !trialEnded && (
        <div className="g-trial-banner">
          <span>
            {t("gestion.abonnement.trialBanner", {
              days: daysLeft ?? 0,
              dayWord: daysLeft === 1 ? t("gestion.abonnement.day") : t("gestion.abonnement.days"),
            })}
            {subscription.currentPeriodEnd && (
              <> ({t("gestion.abonnement.until", { date: formatDate(subscription.currentPeriodEnd, locale) })})</>
            )}
            . {t("gestion.abonnement.trialBannerSuffix")}
          </span>
        </div>
      )}

      {isPaying && subscription.currentPeriodEnd && (
        <div className="g-trial-banner">
          <span>
            {t("gestion.abonnement.offerName")} —{" "}
            {subscription.billingInterval === "ANNUAL" ? t("gestion.abonnement.annualPlan") : t("gestion.abonnement.monthlyPlan")}{" "}
            {t("gestion.abonnement.activeRenewal", { date: formatDate(subscription.currentPeriodEnd, locale) })}
          </span>
        </div>
      )}

      {hasPendingChoice && (
        <div className="g-trial-banner">
          <span>
            {t("gestion.abonnement.pendingChoice", {
              tier: t("gestion.abonnement.offerName"),
              interval: intervalLabel(subscription.billingInterval),
              price: subscription.priceAmount ?? "",
            })}
          </span>
        </div>
      )}

      <div className="g-card">
        <h2>{t("gestion.abonnement.chooseTierTitle")}</h2>
        <div className="g-hint">{t("gestion.abonnement.chooseTierHint")}</div>

        <div className="g-plan-grid">
          {(() => {
            const { monthly, annual } = TIER_PRICING.PALIER_2;
            const offered = monthsOffered(monthly, annual);
            const isChosen = hasPendingChoice || isLapsed;

            return (
              <div className="g-plan-card g-plan-card--featured">
                <h3>{t("gestion.abonnement.offerName")}</h3>
                <div className="g-plan-note" style={{ marginBottom: 10 }}>
                  {t("gestion.abonnement.offerTagline")}
                </div>

                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 14px", display: "flex", flexDirection: "column", gap: 6 }}>
                  {offerFeatures(t).map((f) => (
                    <li key={f} style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: "0.85rem" }}>
                      <Check size={15} style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="g-plan-price">
                  {monthly} DT <span>{t("gestion.abonnement.perMonth")}</span>
                </div>
                <div className="g-plan-note">
                  {t("gestion.abonnement.orAnnual", { amount: annual, months: offered })}
                </div>
                <div className="g-plan-note">{t("gestion.abonnement.offerTrialNote")}</div>

                {isPaying ? (
                  <span className="g-plan-current">
                    <Check size={15} /> {t("gestion.abonnement.currentPlan", {
                      interval: intervalLabel(subscription.billingInterval),
                    })}
                  </span>
                ) : (
                  <>
                    {isChosen && (
                      <span className="g-plan-current">
                        <Check size={15} /> {t("gestion.abonnement.chosenPlan", {
                          interval: intervalLabel(subscription.billingInterval),
                        })}
                      </span>
                    )}
                    <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                      <form action={chooseBillingPlan} style={{ flex: 1 }}>
                        <input type="hidden" name="billingInterval" value="MONTHLY" />
                        <button type="submit" className="g-btn" style={{ width: "100%" }}>
                          {t("gestion.abonnement.monthly")}
                        </button>
                      </form>
                      <form action={chooseBillingPlan} style={{ flex: 1 }}>
                        <input type="hidden" name="billingInterval" value="ANNUAL" />
                        <button type="submit" className="g-btn" style={{ width: "100%" }}>
                          {t("gestion.abonnement.annual")}
                        </button>
                      </form>
                    </div>
                  </>
                )}
              </div>
            );
          })()}
        </div>
      </div>
    </>
  );
}
