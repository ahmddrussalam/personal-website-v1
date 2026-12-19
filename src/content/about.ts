import type { Localized } from "@/i18n/localized";

/** The full About page. Plain facts in my own voice; no dates I can't back up. */
export const aboutStory: Localized<string[]> = {
  en: [
    "I got curious about building things in high school. I wanted to make my own apps and websites, not just use other people's.",
    "Later I joined a 6-month full-stack bootcamp. It gave me structure, but honestly it was maybe 20% of what I know. The other 80% came from building, breaking things, and searching for answers on my own.",
    "The biggest change came after I finished high school. I realized nobody was going to change my life for me. Motivation from outside helps, but change comes from within. So I started turning negative energy into training and into building.",
    "Today I work a full-time physical job. The rest of my time goes into code, math and English, because I'm preparing to study Computer Science abroad, somewhere technology moves fast. Before university, I want to ship five useful apps of my own.",
  ],
  id: [
    "Aku mulai penasaran bikin sesuatu sejak SMA. Aku pengen bikin aplikasi dan website sendiri, bukan cuma pakai buatan orang lain.",
    "Habis itu aku ikut bootcamp full-stack 6 bulan. Bootcamp ngasih aku struktur, tapi jujur mungkin cuma 20% dari yang aku tahu sekarang. 80% sisanya datang dari bikin sesuatu, ngerusakin, terus nyari jawabannya sendiri.",
    "Perubahan paling besar datang setelah lulus SMA. Aku sadar nggak ada yang bakal ngubah hidupku selain aku sendiri. Motivasi dari luar itu bantu, tapi perubahan datang dari dalam. Jadi aku mulai ngalihin energi negatif ke olahraga dan ke membangun sesuatu.",
    "Sekarang aku kerja fisik full-time. Sisa waktunya aku pakai buat ngoding, matematika, dan bahasa Inggris, karena aku lagi persiapan kuliah Ilmu Komputer di luar negeri, di tempat yang teknologinya maju banget. Sebelum kuliah, aku mau rilis lima aplikasi berguna buatanku sendiri.",
  ],
};

export const journey: { label: Localized; text: Localized }[] = [
  { label: { en: "High school", id: "SMA" }, text: { en: "Curious about building my own apps", id: "Penasaran bikin aplikasi sendiri" } },
  { label: { en: "Bootcamp", id: "Bootcamp" }, text: { en: "6 months: HTML → React → Redux", id: "6 bulan: HTML → React → Redux" } },
  { label: { en: "App 1 of 5", id: "Aplikasi 1 dari 5" }, text: { en: "MyzFlow, a store & finance app", id: "MyzFlow, aplikasi toko & keuangan" } },
  { label: { en: "Now", id: "Sekarang" }, text: { en: "Learning backend, preparing to study abroad", id: "Belajar backend, persiapan kuliah ke luar negeri" } },
];

export const principles: { title: Localized; body: Localized }[] = [
  {
    title: { en: "Understand what I ship", id: "Pahami yang aku rilis" },
    body: { en: "AI writes a lot of my code. If I can't explain a part, it isn't finished.", id: "AI nulis banyak kodeku. Kalau aku belum bisa jelasin satu bagian, berarti belum selesai." },
  },
  {
    title: { en: "Change comes from within", id: "Perubahan datang dari dalam" },
    body: { en: "Outside motivation helps. Action is still my job.", id: "Motivasi dari luar itu bantu. Tapi aksinya tetap tugasku." },
  },
  {
    title: { en: "Be useful", id: "Jadi orang yang berguna" },
    body: { en: "Don't make life harder for others, and help where I can. Good software does the same.", id: "Jangan nyusahin orang, dan bantu kalau bisa. Software yang bagus juga begitu." },
  },
];

/** Small personal facts for Beyond Code. */
export const littleThings: Localized<string[]> = {
  en: [
    "South Korea is at the top of my study list: the technology, the four seasons, skincare, and gym culture.",
    "Bad days go into the gym.",
    "I love photography, nature, travel and music. Someday I'd like to sing, too.",
  ],
  id: [
    "Korea Selatan ada di urutan teratas daftar kuliahku: teknologinya, empat musimnya, skincare, dan budaya gym-nya.",
    "Hari yang jelek aku lampiasin ke gym.",
    "Aku suka fotografi, alam, jalan-jalan, dan musik. Suatu hari aku juga pengen nyanyi.",
  ],
};
