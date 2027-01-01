import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { LANGUAGE_COOKIE, parseLanguageCookie } from "@/lib/language";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rechnung — German Invoice Generator",
  description:
    "Create clear, print-ready German invoices in English or German with accurate VAT calculations and German euro formatting.",
  applicationName: "Rechnung",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#f9fbfa",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const cookieStore = await cookies();
  const language = parseLanguageCookie(cookieStore.get(LANGUAGE_COOKIE)?.value);

  return (
    <html lang={language} className="bg-background">
      <body>{children}</body>
    </html>
  );
}
