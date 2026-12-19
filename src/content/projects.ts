import type { Localized } from "@/i18n/localized";

/**
 * Projects shown on the site. Featured ones appear on the home page.
 * Case-study details (challenges, lessons) are added in milestone 3.
 */
export type Project = {
  slug: string;
  name: string;
  year: string;
  featured: boolean;
  /** Counts toward the 5 Apps Challenge (my own idea, not a course brief). */
  challenge: boolean;
  kind: Localized;
  summary: Localized;
  honesty?: Localized;
  stack: string[];
  cover: { src: string; width: number; height: number; alt: Localized };
  /** Optional screenshot shown instead of `cover` in light mode. */
  coverLight?: string;
  links: { live?: string; code?: string };
};

export const projects: Project[] = [
  {
    slug: "myzflow",
    name: "MyzFlow",
    year: "2026",
    featured: true,
    challenge: true,
    kind: { en: "Full-stack web app", id: "Aplikasi web full-stack" },
    summary: {
      en: "Store and finance app for small Indonesian shops: cashier, inventory, cash book, customer credit and reports. One backend serves the phone at the counter and the laptop at home.",
      id: "Aplikasi toko dan keuangan untuk warung dan toko kecil: kasir, stok, buku kas, piutang, dan laporan. Satu backend melayani HP di meja kasir dan laptop di rumah.",
    },
    honesty: {
      en: "Built with heavy AI assistance while I was learning frontend. I'm now studying its backend line by line.",
      id: "Dibangun dengan bantuan AI yang besar waktu aku masih belajar frontend. Sekarang aku pelajari backend-nya baris demi baris.",
    },
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Tailwind CSS", "Vitest"],
    cover: {
      src: "/images/projects/myzflow/dashboard-dark.png",
      width: 1440,
      height: 900,
      alt: {
        en: "MyzFlow dashboard showing cash balance, sales and stock alerts",
        id: "Dashboard MyzFlow yang menampilkan saldo kas, penjualan, dan peringatan stok",
      },
    },
    coverLight: "/images/projects/myzflow/dashboard-light.png",
    links: { live: "https://myzflow.vercel.app", code: "https://github.com/ahmddrussalam/MyzFlow" },
  },
  {
    slug: "videobelajar",
    name: "VideoBelajar",
    year: "2026",
    featured: true,
    challenge: false,
    kind: { en: "Bootcamp project · 5 versions", id: "Project bootcamp · 5 versi" },
    summary: {
      en: "An online course platform I rebuilt five times, from static HTML and CSS to React with Redux Toolkit and a REST API. Each version taught me one new layer.",
      id: "Platform kursus online yang aku bangun ulang lima kali, dari HTML dan CSS statis sampai React dengan Redux Toolkit dan REST API. Tiap versi ngajarin satu lapisan baru.",
    },
    stack: ["React", "Vite", "Redux Toolkit", "Axios", "React Router"],
    cover: {
      src: "/images/projects/videobelajar/cover.jpg",
      width: 1440,
      height: 900,
      alt: {
        en: "VideoBelajar home page with a course banner and category tabs",
        id: "Halaman beranda VideoBelajar dengan banner kursus dan tab kategori",
      },
    },
    links: {
      live: "https://mission-8-fe-advance-2.vercel.app",
      code: "https://github.com/ahmddrussalam/Mission-8-FE-Advance-2",
    },
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
