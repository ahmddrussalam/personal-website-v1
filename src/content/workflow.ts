import type { Localized } from "@/i18n/localized";

/** How I build software, step by step, each with real evidence. */
export type WorkflowStep = { title: Localized; body: Localized; evidence: Localized };

export const workflow: WorkflowStep[] = [
  {
    title: { en: "Understand the problem", id: "Pahami masalahnya" },
    body: {
      en: "Before any code, I write down who the app is for and what must never go wrong.",
      id: "Sebelum ngoding, aku tulis dulu aplikasinya buat siapa dan apa yang nggak boleh salah.",
    },
    evidence: {
      en: "MyzFlow started as PROJECT_SPEC.md, including its money rules.",
      id: "MyzFlow dimulai dari PROJECT_SPEC.md, termasuk aturan soal uangnya.",
    },
  },
  {
    title: { en: "Plan the architecture", id: "Rancang arsitektur" },
    body: {
      en: "Decide the layers and where data lives, so features have a clear place to go.",
      id: "Tentukan lapisan dan tempat data disimpan, biar tiap fitur jelas taruh di mana.",
    },
    evidence: {
      en: "Pages → server actions → services → database, each with one job.",
      id: "Halaman → server action → service → database, masing-masing satu tugas.",
    },
  },
  {
    title: { en: "Design the experience", id: "Desain pengalamannya" },
    body: {
      en: "Start from the real situation: a shop owner at the counter holds a phone, not a laptop.",
      id: "Mulai dari situasi nyata: pemilik toko di meja kasir pegang HP, bukan laptop.",
    },
    evidence: {
      en: "On phones, MyzFlow swaps tables for card lists and a bottom tab bar.",
      id: "Di HP, MyzFlow ganti tabel jadi daftar kartu dan tab bar di bawah.",
    },
  },
  {
    title: { en: "Build with AI", id: "Bangun bareng AI" },
    body: {
      en: "Claude and ChatGPT help me plan and break problems down; Claude Code and Codex help me build.",
      id: "Claude dan ChatGPT bantu aku merencanakan dan memecah masalah; Claude Code dan Codex bantu aku membangun.",
    },
    evidence: {
      en: "An AGENTS.md file gives the AI the project's rules before it writes code.",
      id: "File AGENTS.md ngasih AI aturan project sebelum dia nulis kode.",
    },
  },
  {
    title: { en: "Debug", id: "Debugging" },
    body: {
      en: "Reproduce the bug, read the error, then fix it. I ask the AI why before I accept a change.",
      id: "Ulangi bug-nya, baca error-nya, baru perbaiki. Aku tanya AI kenapa sebelum nerima perubahan.",
    },
    evidence: {
      en: "Each fix lands as its own small, named commit.",
      id: "Tiap perbaikan masuk sebagai commit kecil dengan nama yang jelas.",
    },
  },
  {
    title: { en: "Test", id: "Testing" },
    body: {
      en: "The rules that matter most get automated tests, so a change can't quietly break them.",
      id: "Aturan yang paling penting dikasih test otomatis, biar perubahan nggak diam-diam merusaknya.",
    },
    evidence: {
      en: "MyzFlow runs 5 Vitest suites against a real in-memory PostgreSQL.",
      id: "MyzFlow punya 5 suite Vitest yang jalan di PostgreSQL sungguhan di memori.",
    },
  },
  {
    title: { en: "Deploy", id: "Deploy" },
    body: {
      en: "If people can't open it, it isn't finished. Every project ships with a live demo.",
      id: "Kalau orang nggak bisa buka, berarti belum selesai. Tiap project rilis dengan demo live.",
    },
    evidence: {
      en: "Everything here is deployed on Vercel straight from GitHub.",
      id: "Semua project di sini di-deploy ke Vercel langsung dari GitHub.",
    },
  },
  {
    title: { en: "Iterate", id: "Iterasi" },
    body: {
      en: "Ship, look at what's weak, and improve it. Then document what changed.",
      id: "Rilis, lihat bagian yang masih lemah, lalu perbaiki. Habis itu catat apa yang berubah.",
    },
    evidence: {
      en: "VideoBelajar went through five versions, one new skill each time.",
      id: "VideoBelajar melewati lima versi, satu skill baru tiap kali.",
    },
  },
];
