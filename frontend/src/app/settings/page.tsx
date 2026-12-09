import type { Metadata } from "next";
import AccountSettingsPage from "@/components/settings/AccountSettingsPage";
import { getRequestLocale } from "@/i18n/get-request-locale";
import { getMessages } from "@/i18n/messages";

export async function generateMetadata(): Promise<Metadata> {
  const copy = getMessages(await getRequestLocale());

  return {
    title: copy.settings.metaTitle,
    description: copy.settings.metaDescription,
  };
}

export default function SettingsPage() {
  return <AccountSettingsPage />;
}
