import type { Metadata } from "next";
import LegalDocumentPage from "@/components/legal/LegalDocumentPage";
import { getRequestLocale } from "@/i18n/get-request-locale";
import { getMessages } from "@/i18n/messages";

export async function generateMetadata(): Promise<Metadata> {
  const copy = getMessages(await getRequestLocale());

  return {
    title: copy.legal.accountDeletionMetaTitle,
    description: copy.legal.accountDeletionDescription,
  };
}

export default function AccountDeletionPage() {
  return <LegalDocumentPage kind="account-deletion" />;
}
