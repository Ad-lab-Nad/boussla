import { getCurrentUser } from "@/lib/current-user";
import { getServerT } from "@/lib/i18n/server";

/**
 * getServerT() for the signed-in app: picks the wording set from the
 * account's activity type, so a service business reads "prestation /
 * encaissé" where a shop reads "produit / livré". Only for pages behind
 * login (getCurrentUser redirects to /login without a session).
 */
export async function getGestionT() {
  const user = await getCurrentUser();
  return getServerT(user.activityType === "SERVICES" ? "services" : "default");
}
