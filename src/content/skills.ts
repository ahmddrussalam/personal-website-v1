import type { Localized } from "@/i18n/localized";

/**
 * Only tools I have actually used. "comfortable" = I can work with it without AI.
 * Move a skill up a group when that becomes true; never before.
 */
export type SkillGroup = { id: string; title: Localized; note: Localized; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    id: "comfortable",
    title: { en: "Comfortable", id: "Sudah nyaman" },
    note: { en: "I can build with these on my own.", id: "Bisa aku pakai sendiri tanpa bantuan." },
    items: ["HTML", "CSS", "JavaScript", "React", "Git", "GitHub"],
  },
  {
    id: "projects",
    title: { en: "Used in projects", id: "Dipakai di project" },
    note: { en: "Shipped with them; still learning them deeply.", id: "Udah dipakai rilis; masih dipelajari lebih dalam." },
    items: ["TypeScript", "Next.js", "Tailwind CSS", "Vite", "Redux Toolkit", "Zustand", "Axios", "PostgreSQL", "Drizzle ORM", "Vitest", "Vercel"],
  },
  {
    id: "ai",
    title: { en: "AI tools", id: "Tool AI" },
    note: { en: "Part of how I plan, build and learn.", id: "Bagian dari cara aku merencanakan, membangun, dan belajar." },
    items: ["Claude", "Claude Code", "ChatGPT", "Codex"],
  },
];

export const learningNext: Localized<string[]> = {
  en: ["Backend fundamentals with Node.js", "Databases and SQL", "Web security basics"],
  id: ["Dasar backend dengan Node.js", "Database dan SQL", "Dasar keamanan web"],
};
