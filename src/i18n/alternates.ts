import { locales, type Locale } from "./config";

/**
 * canonical + hreflang links for one page, e.g. path "/work".
 * Tells search engines that /en/work and /id/work are the same page in two languages.
 */
export function localeAlternates(locale: Locale, path = "") {
  return {
    canonical: `/${locale}${path}`,
    languages: {
      ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
      "x-default": `/en${path}`,
    },
  };
}
