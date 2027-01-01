import { cookies } from "next/headers";
import { InvoiceGenerator } from "@/components/invoice-generator";
import { LANGUAGE_COOKIE, parseLanguageCookie } from "@/lib/language";

export default async function HomePage() {
  const cookieStore = await cookies();
  const initialLanguage = parseLanguageCookie(cookieStore.get(LANGUAGE_COOKIE)?.value);

  return <InvoiceGenerator initialLanguage={initialLanguage} />;
}
