import type { Metadata } from "next";
import { Geist } from "next/font/google";
import AuthProvider from "@/components/auth/AuthProvider";
import LocaleProvider from "@/components/i18n/LocaleProvider";
import { getRequestLocale } from "@/i18n/get-request-locale";
import { getMessages } from "@/i18n/messages";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const copy = getMessages(locale);

  return {
    title: copy.metadata.title,
    description: copy.metadata.description,
  };
}

export default async function RootLayout({
  children,
}: LayoutProps<"/">) {
  const locale = await getRequestLocale();

  return (
    <html lang={locale} className={geistSans.variable}>
      <body>
        <LocaleProvider initialLocale={locale}>
          <AuthProvider>{children}</AuthProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
