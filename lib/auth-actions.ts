"use server";

import { redirect } from "next/navigation";
import { after } from "next/server";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { getOrCreateSubscription, priceFor } from "@/lib/subscription";
import { getServerT } from "@/lib/i18n/server";
import type { TFunction } from "@/lib/i18n/translate";
import { sendWelcomeEmail } from "@/lib/welcome-email";
import { parseIdentifier } from "@/lib/auth-identifier";
import { authErrorCode, recordSignupEvent } from "@/lib/signup-events";

export type AuthActionState = { error?: string; success?: string } | null;

function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
}

// Messages follow the visitor's language (locale cookie, set by the Arabic
// landing page or the in-app language switcher) — see lib/i18n/server.ts.
function mapAuthError(message: string, t: TFunction): string {
  if (/invalid login credentials/i.test(message)) return t("auth.errors.invalidCredentials");
  if (/email not confirmed/i.test(message)) return t("auth.errors.emailNotConfirmed");
  if (/already registered|already exists/i.test(message)) return t("auth.errors.alreadyRegistered");
  if (/password.*(least|character)/i.test(message)) return t("auth.errors.passwordTooShort");
  if (/rate limit/i.test(message)) return t("auth.errors.rateLimit");
  return message;
}

export async function signUp(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  // "identifier" = phone number or email (lib/auth-identifier.ts).
  const rawIdentifier = String(formData.get("identifier") ?? formData.get("email") ?? "");
  const password = String(formData.get("password") || "");
  const confirmPassword = String(formData.get("confirmPassword") || "");
  const industry = String(formData.get("industry") || "").trim() || null;
  const marketingConsent = formData.get("marketingConsent") === "on";
  const activityType = formData.get("activityType") === "SERVICES" ? "SERVICES" : "PRODUCTS";
  const { t, locale } = await getServerT();

  // Each early exit is logged (anonymously) so /admin/visites can show
  // where people get stuck on the form.
  const fail = (code: string, message: string) => {
    after(() => recordSignupEvent("error", code));
    return { error: message };
  };
  if (!rawIdentifier.trim() || !password) return fail("missing_fields", t("auth.errors.emailPasswordRequired"));
  const identifier = parseIdentifier(rawIdentifier);
  if (!identifier) {
    // Which shape was rejected, never the value itself.
    const shape = /@/.test(rawIdentifier) ? "email" : `digits_${rawIdentifier.replace(/\D/g, "").length}`;
    return fail(`invalid_identifier:${shape}`, t("auth.errors.identifierInvalid"));
  }
  const email = identifier.email;
  if (password.length < 8) return fail("password_short", t("auth.errors.passwordTooShort"));
  // The signup form no longer asks for a confirmation (eye toggle instead);
  // still checked when one is sent.
  if (confirmPassword && password !== confirmPassword) return fail("password_mismatch", t("auth.fields.mismatch"));

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: `${siteUrl()}/auth/confirm?next=/gestion` },
  });

  if (error) return fail(authErrorCode(error.message), mapAuthError(error.message, t));

  // Signing up with an email that already has an account doesn't error:
  // Supabase returns a fake user with no identities and sends no email. Say
  // so instead of a misleading "check your inbox" — and never touch the
  // existing User row with that fake id.
  if (data.user && data.user.identities?.length === 0) {
    return fail(`account_exists:${identifier.kind}`, t("auth.errors.accountExists"));
  }

  const authUserId = data.user?.id;
  if (authUserId) {
    // Claim-or-create: a pre-existing single-tenant row with this email
    // (from before real auth existed) gets linked rather than duplicated —
    // its data (products, orders, stock...) carries over untouched.
    const user = await prisma.user.upsert({
      where: { email },
      update: {
        authUserId,
        industry,
        locale,
        marketingConsent,
        marketingConsentAt: marketingConsent ? new Date() : null,
        activityType,
      },
      create: {
        email,
        authUserId,
        industry,
        locale,
        marketingConsent,
        marketingConsentAt: marketingConsent ? new Date() : null,
        activityType,
      },
    });
    // Starts the free trial. A no-op if this account (new or claimed)
    // already has a subscription.
    const subscription = await getOrCreateSubscription(user.id);

    // A pricing button on the landing page (?plan=…, carried through the
    // signup form) is recorded as the trial's pending choice — the same
    // thing chooseBillingPlan stores — so the Abonnement page and the back
    // office show it. There is a single offer now, so any plan value means
    // it (old links still say palier1/palier2). The trial grants full access.
    const plan = formData.get("plan");
    if (plan && subscription.status === "TRIALING") {
      await prisma.subscription.update({
        where: { id: subscription.id },
        data: { tier: "PALIER_2", billingInterval: "MONTHLY", priceAmount: priceFor("PALIER_2", "MONTHLY") },
      });
    }

    // After the response (and the redirect below): a slow mail server must
    // never hold up or fail the sign-up itself.
    // Phone accounts have no real mailbox — the founder reaches them on
    // WhatsApp instead.
    if (identifier.kind === "email") after(() => sendWelcomeEmail(email, locale));
    after(() => recordSignupEvent("success", identifier.kind));
  }

  if (data.session) {
    // Email confirmation is disabled on this project — already signed in.
    // ?bienvenue=1 lets the dashboard report the sign-up to the Meta Pixel.
    redirect("/gestion?bienvenue=1");
  }

  return { success: t("auth.success.signupCheckEmail") };
}

export async function signIn(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const rawIdentifier = String(formData.get("identifier") ?? formData.get("email") ?? "");
  const password = String(formData.get("password") || "");
  const next = String(formData.get("next") || "/gestion");
  const { t } = await getServerT();

  if (!rawIdentifier.trim() || !password) return { error: t("auth.errors.emailPasswordRequired") };
  const identifier = parseIdentifier(rawIdentifier);
  if (!identifier) return { error: t("auth.errors.invalidCredentials") };
  const email = identifier.email;

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: mapAuthError(error.message, t) };

  redirect(next.startsWith("/") ? next : "/gestion");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function requestPasswordReset(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const rawIdentifier = String(formData.get("identifier") ?? formData.get("email") ?? "");
  const { t } = await getServerT();
  if (!rawIdentifier.trim()) return { error: t("auth.errors.emailRequired") };
  const identifier = parseIdentifier(rawIdentifier);
  if (!identifier) return { error: t("auth.errors.identifierInvalid") };
  // A phone account has no mailbox to send the link to.
  if (identifier.kind === "phone") return { error: t("auth.errors.phoneReset") };
  const email = identifier.email;

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${siteUrl()}/auth/confirm?next=/reset-password`,
  });

  // Same message whether or not the email exists — this endpoint must not
  // let anyone probe which addresses have an account.
  if (error && !/rate limit/i.test(error.message)) {
    return { error: mapAuthError(error.message, t) };
  }
  return { success: t("auth.success.resetSent") };
}

export async function updatePassword(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const password = String(formData.get("password") || "");
  const confirmPassword = String(formData.get("confirmPassword") || "");
  const { t } = await getServerT();

  if (password.length < 8) return { error: t("auth.errors.passwordTooShort") };
  if (password !== confirmPassword) return { error: t("auth.fields.mismatch") };

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: mapAuthError(error.message, t) };

  redirect("/gestion");
}
