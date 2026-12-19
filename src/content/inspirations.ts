import type { Localized } from "@/i18n/localized";

/**
 * People who keep me going. Text is in my own words (paraphrased, not quotes).
 * No photos of public figures: their photos are not mine to publish.
 * Add `link` (an official channel) when you have one you trust.
 */
export type Inspiration = {
  name: string;
  who: Localized;
  lesson: Localized;
  link?: string;
};

export const inspirations: Inspiration[] = [
  {
    name: "Minji",
    who: { en: "Singer, NewJeans", id: "Penyanyi, NewJeans" },
    lesson: {
      en: "Watching how hard she worked to make it reminds me to chase the highest version of myself, and to keep going when it gets hard.",
      id: "Lihat perjuangannya sampai bisa debut bikin aku inget buat ngejar versi terbaik diriku, dan tetap jalan waktu lagi berat.",
    },
  },
  {
    name: "Leonardo Edwin",
    who: { en: "YouTuber", id: "YouTuber" },
    lesson: {
      en: "I've watched his videos since 2020. They showed me that studying abroad is possible, and pushed me to make a real plan: a bachelor's abroad first, then America.",
      id: "Aku nonton videonya sejak 2020. Dari dia aku tahu kuliah di luar negeri itu mungkin, dan aku jadi bikin rencana nyata: S1 di luar negeri dulu, baru Amerika.",
    },
  },
  {
    name: "Pandji Pragiwaksono",
    who: { en: "Comedian", id: "Komika" },
    lesson: {
      en: "Something he said on a podcast stuck with me: a dream doesn't die just because you bury it. I remind myself of it almost every day.",
      id: "Ada omongannya di podcast yang nempel banget: mimpi itu nggak mati cuma karena dikubur. Hampir tiap hari aku inget itu.",
    },
  },
  {
    name: "dr. Tirta",
    who: { en: "Doctor and public speaker", id: "Dokter dan pembicara publik" },
    lesson: {
      en: "From a talk I watched: a dream stays a dream if you never write it down, and a written dream won't happen if you never act on it. So I write mine down, then work.",
      id: "Dari talk yang aku tonton: mimpi cuma jadi mimpi kalau nggak pernah ditulis, dan mimpi yang ditulis nggak akan terjadi kalau nggak dilakuin. Jadi aku tulis, terus aku kerjain.",
    },
  },
  {
    name: "Steve Jobs",
    who: { en: "Co-founder of Apple", id: "Salah satu pendiri Apple" },
    lesson: {
      en: "He was doubted early on and kept building anyway. Being underestimated isn't the end of the story.",
      id: "Dia sempat diremehkan di awal, tapi tetap membangun. Diremehin bukan akhir cerita.",
    },
  },
];
