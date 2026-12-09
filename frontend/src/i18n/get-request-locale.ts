import { cookies } from "next/headers";
import { LOCALE_COOKIE, resolveLocale } from "@/i18n/locale";
import type { Locale } from "@/i18n/messages";

export async function getRequestLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  return resolveLocale(cookieStore.get(LOCALE_COOKIE)?.value);
}
