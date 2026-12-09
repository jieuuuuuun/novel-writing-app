import type { Metadata } from "next";
import LegalDocumentPage from "@/components/legal/LegalDocumentPage";
import { getRequestLocale } from "@/i18n/get-request-locale";
import { getMessages } from "@/i18n/messages";

export async function generateMetadata(): Promise<Metadata> {
  const copy = getMessages(await getRequestLocale());

  return {
    title: copy.legal.privacyMetaTitle,
    description: copy.legal.privacyDescription,
  };
}

export default function PrivacyPage() {
  return <LegalDocumentPage kind="privacy" />;
}
