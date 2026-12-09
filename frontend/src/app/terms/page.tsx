import type { Metadata } from "next";
import LegalDocumentPage from "@/components/legal/LegalDocumentPage";
import { getRequestLocale } from "@/i18n/get-request-locale";
import { getMessages } from "@/i18n/messages";

export async function generateMetadata(): Promise<Metadata> {
  const copy = getMessages(await getRequestLocale());

  return {
    title: copy.legal.termsMetaTitle,
    description: copy.legal.termsDescription,
  };
}

export default function TermsPage() {
  return <LegalDocumentPage kind="terms" />;
}
