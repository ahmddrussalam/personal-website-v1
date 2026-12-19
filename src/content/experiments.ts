import type { Localized } from "@/i18n/localized";

/** Small early projects: proof of the starting point, not featured work. */
export type Experiment = {
  name: string;
  summary: Localized;
  stack: string[];
  image?: { src: string; width: number; height: number };
  links: { live?: string; code?: string };
};

export const experiments: Experiment[] = [
  {
    name: "To-Do List",
    summary: {
      en: "Tasks with priorities and due dates, a done list and an editable profile. DOM and events in plain JavaScript.",
      id: "Tugas dengan prioritas dan tenggat, daftar selesai, dan profil yang bisa diedit. DOM dan event pakai JavaScript murni.",
    },
    stack: ["HTML", "CSS", "JavaScript"],
    image: { src: "/images/projects/todo-list.png", width: 1354, height: 925 },
    links: { live: "https://to-do-list-app-mu-dusky-73.vercel.app", code: "https://github.com/ahmddrussalam/To-Do-List-App" },
  },
  {
    name: "Linktree Dummy",
    summary: {
      en: "A single page of my social links. One of my first layouts.",
      id: "Satu halaman berisi link sosmedku. Salah satu layout pertamaku.",
    },
    stack: ["HTML", "CSS"],
    image: { src: "/images/projects/linktree.png", width: 1348, height: 903 },
    links: { live: "https://linktree-dummy-drab.vercel.app", code: "https://github.com/ahmddrussalam/Linktree-Dummy" },
  },
  {
    name: "Calculator",
    summary: { en: "A basic calculator to practise DOM events.", id: "Kalkulator sederhana untuk latihan event DOM." },
    stack: ["HTML", "CSS", "JavaScript"],
    links: { code: "https://github.com/ahmddrussalam/calculator-v1" },
  },
  {
    name: "JS Journey",
    summary: {
      en: "My JavaScript fundamentals, exercise by exercise: variables, operators, functions.",
      id: "Dasar-dasar JavaScript-ku, latihan demi latihan: variabel, operator, fungsi.",
    },
    stack: ["JavaScript"],
    links: { code: "https://github.com/ahmddrussalam/JS-Journey" },
  },
];
