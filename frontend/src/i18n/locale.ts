import { defaultLocale, isLocale, type Locale } from "@/i18n/messages";

export const LOCALE_COOKIE = "arcnote_locale";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export function resolveLocale(value: string | undefined | null): Locale {
  const candidate = value ?? undefined;
  return isLocale(candidate) ? candidate : defaultLocale;
}

export function writeLocaleCookie(locale: Locale) {
  if (typeof document === "undefined") {
    return;
  }

  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=${LOCALE_COOKIE_MAX_AGE}; SameSite=Lax${secure}`;
}
