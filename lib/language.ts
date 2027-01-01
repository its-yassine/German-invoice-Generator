export type Language = "en" | "de";

export const LANGUAGE_COOKIE = "invoice-language";

export function parseLanguageCookie(value: string | undefined): Language {
  return value === "de" ? "de" : "en";
}
