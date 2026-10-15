export const CONSENT_COOKIE = "marters_consent";
export const OPEN_COOKIE_SETTINGS = "marters:open-cookie-settings";
export const CONSENT_CHANGED = "marters:consent-changed";
const SIX_MONTHS = 60 * 60 * 24 * 183;

export type Consent = "all" | "essential";

export function readConsent(): Consent | null {
  const match = document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${CONSENT_COOKIE}=`));
  const value = match?.split("=")[1];
  return value === "all" || value === "essential" ? value : null;
}

export function writeConsent(value: Consent) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${value}; Max-Age=${SIX_MONTHS}; Path=/; SameSite=Lax${secure}`;
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGED, { detail: value }));
}
