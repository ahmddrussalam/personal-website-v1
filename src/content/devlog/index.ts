import type { Localized } from "@/i18n/localized";

/**
 * Devlog posts. To add one:
 * 1. Create a folder in src/content/devlog/<slug>/ with en.mdx and id.mdx
 * 2. Add an entry here (newest first)
 */
export type Post = {
  slug: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  title: Localized;
  summary: Localized;
  tags: string[];
};

export const posts: Post[] = [
  {
    slug: "the-404-that-said-200",
    date: "2026-12-19",
    title: { en: "The 404 page that said 200", id: "Halaman 404 yang bilang 200" },
    summary: {
      en: "A page that didn't exist was telling browsers everything was fine. What a status code is, why it happened, and the one-line fix.",
      id: "Halaman yang nggak ada malah bilang ke browser kalau semuanya baik-baik aja. Apa itu status code, kenapa bisa terjadi, dan perbaikannya.",
    },
    tags: ["Next.js", "HTTP", "Debugging"],
  },
  {
    slug: "rebuilding-my-portfolio",
    date: "2026-12-19",
    title: { en: "Why I rebuilt my portfolio from scratch", id: "Kenapa aku bangun ulang portfolio dari nol" },
    summary: {
      en: "My first portfolio was four links and a contact form. Here's what was wrong with it, and the decisions behind this version.",
      id: "Portfolio pertamaku cuma empat link dan satu form kontak. Ini yang salah dari versi itu, dan keputusan di balik versi ini.",
    },
    tags: ["Portfolio", "Next.js", "AI-assisted"],
  },
];

export async function loadPost(slug: string, locale: "en" | "id") {
  const mod = await import(`./${slug}/${locale}.mdx`);
  return mod.default as React.ComponentType;
}
