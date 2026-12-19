import type { Locale } from "./config";

/** "19 December 2026" / "19 Desember 2026". Dates are YYYY-MM-DD and read as UTC. */
export function formatDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}
