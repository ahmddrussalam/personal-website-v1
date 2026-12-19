import type { Dictionary } from "@/i18n/get-dictionary";

export type NavKey = keyof Pick<
  Dictionary["nav"],
  "work" | "about" | "workflow" | "devlog" | "beyondCode" | "contact"
>;

/** Main navigation. `href` is relative to the locale root ("" = home). */
export const navItems: { key: NavKey; href: string }[] = [
  { key: "work", href: "/work" },
  { key: "about", href: "/about" },
  { key: "workflow", href: "#workflow" },
  { key: "devlog", href: "/devlog" },
  { key: "beyondCode", href: "/beyond-code" },
  { key: "contact", href: "#contact" },
];

/** Build a locale-aware link. "#section" links point at sections on the home page. */
export function localeHref(locale: string, href: string) {
  return `/${locale}${href}`;
}
