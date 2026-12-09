import type { Metadata } from "next";
import LandingPage from "@/components/landing/LandingPage";
import { getRequestLocale } from "@/i18n/get-request-locale";
import { getMessages } from "@/i18n/messages";

export async function generateMetadata(): Promise<Metadata> {
  const copy = getMessages(await getRequestLocale());

  return {
    title: copy.landing.metaTitle,
    description: copy.landing.metaDescription,
  };
}

export default function Home() {
  return <LandingPage />;
}
