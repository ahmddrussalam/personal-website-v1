import type { CaseStudy } from "./types";

const gh = "https://github.com/ahmddrussalam";

export const videobelajar: CaseStudy = {
  slug: "videobelajar",
  role: { en: "Solo bootcamp project, built from a Figma brief", id: "Project bootcamp solo, dari brief Figma" },
  status: { en: "Live (version 5)", id: "Live (versi 5)" },
  sections: [
    {
      kind: "text",
      id: "overview",
      title: { en: "Overview", id: "Gambaran" },
      paragraphs: {
        en: [
          "VideoBelajar is an online course platform from my bootcamp. The design came as a Figma file; every mission asked for the same app to be rebuilt or extended with something new.",
          "So instead of five small projects, I have one project in five versions. Each version changed one layer, which made it easy to see what that layer actually does.",
        ],
        id: [
          "VideoBelajar adalah platform kursus online dari bootcamp-ku. Desainnya dikasih dalam bentuk file Figma; tiap misi minta aplikasi yang sama dibangun ulang atau ditambah sesuatu yang baru.",
          "Jadi bukannya lima project kecil, aku punya satu project dalam lima versi. Tiap versi mengubah satu lapisan, jadi gampang kelihatan apa fungsi lapisan itu sebenarnya.",
        ],
      },
    },
    {
      kind: "timeline",
      id: "versions",
      title: { en: "Five versions", id: "Lima versi" },
      versions: [
        {
          version: "v1",
          title: { en: "Static HTML & CSS", id: "HTML & CSS statis" },
          body: {
            en: "Login, register and home pages as plain HTML and CSS, made responsive by hand.",
            id: "Halaman login, daftar, dan beranda pakai HTML dan CSS biasa, dibikin responsif manual.",
          },
          stack: ["HTML", "CSS"],
          links: { code: `${gh}/video-belajar-app-M3` },
        },
        {
          version: "v2",
          title: { en: "Rebuilt in React", id: "Dibangun ulang pakai React" },
          body: {
            en: "A React app with 11 pages (course detail, checkout, orders, my courses, learning, profile and more), reusable components and React Router.",
            id: "Aplikasi React dengan 11 halaman (detail kursus, checkout, pesanan, kelas saya, belajar, profil, dan lainnya), komponen yang bisa dipakai ulang, dan React Router.",
          },
          stack: ["React", "Vite", "React Router"],
          links: { code: `${gh}/Mission-5-FE-Intermediate-1` },
        },
        {
          version: "v3",
          title: { en: "CRUD with useState", id: "CRUD dengan useState" },
          body: {
            en: "Add, edit and delete courses on the home page, with a form modal and a confirm-before-delete dialog.",
            id: "Tambah, ubah, dan hapus kursus di beranda, dengan modal form dan dialog konfirmasi sebelum menghapus.",
          },
          stack: ["React", "useState"],
          links: { code: `${gh}/Mission-6-FE-Intermediate-2` },
        },
        {
          version: "v4",
          title: { en: "A real API + Zustand", id: "API sungguhan + Zustand" },
          body: {
            en: "Course data moved to a REST API (MockAPI). One Axios instance with interceptors turns network errors into readable messages, Zustand holds global state, and every request has loading, error and retry states.",
            id: "Data kursus pindah ke REST API (MockAPI). Satu instance Axios dengan interceptor mengubah error jaringan jadi pesan yang mudah dipahami, Zustand menyimpan state global, dan tiap request punya status loading, error, dan tombol coba lagi.",
          },
          stack: ["Axios", "Zustand", "MockAPI"],
          links: { live: "https://mission-7-fe-advance-1.vercel.app", code: `${gh}/Mission-7-FE-Advance-1` },
        },
        {
          version: "v5",
          title: { en: "Redux Toolkit", id: "Redux Toolkit" },
          body: {
            en: "Same API, but global state moved to a Redux Toolkit slice with async thunks for fetching, adding, editing and deleting. A list view joined the grid.",
            id: "API-nya sama, tapi state global pindah ke slice Redux Toolkit dengan async thunk untuk ambil, tambah, ubah, dan hapus data. Ada tampilan daftar selain grid.",
          },
          stack: ["Redux Toolkit", "Axios"],
          links: { live: "https://mission-8-fe-advance-2.vercel.app", code: `${gh}/Mission-8-FE-Advance-2` },
        },
      ],
    },
    {
      kind: "pairs",
      id: "challenges",
      title: { en: "Challenges", id: "Tantangan" },
      pairs: [
        {
          problem: { en: "The screen and the data drifting apart", id: "Tampilan dan data jadi nggak sinkron" },
          solution: {
            en: "Keep one source of truth. In v4 a store and a custom hook own the course list; components only read from it and call its actions.",
            id: "Pegang satu sumber kebenaran. Di v4, satu store dan custom hook memegang daftar kursus; komponen cuma membaca dan memanggil aksinya.",
          },
        },
        {
          problem: { en: "Network errors that confuse people", id: "Error jaringan yang bikin bingung" },
          solution: {
            en: "An Axios response interceptor maps timeouts, 404s and server errors to plain Indonesian messages, and the page shows a retry button.",
            id: "Interceptor response Axios mengubah timeout, 404, dan error server jadi pesan bahasa Indonesia yang jelas, dan halamannya menampilkan tombol coba lagi.",
          },
        },
        {
          problem: { en: "Choosing a state library", id: "Memilih library state" },
          solution: {
            en: "Building the same feature twice made the trade-off concrete: Zustand needed less code, Redux Toolkit gave more structure.",
            id: "Membangun fitur yang sama dua kali bikin perbandingannya nyata: Zustand butuh kode lebih sedikit, Redux Toolkit ngasih struktur lebih rapi.",
          },
        },
      ],
    },
    {
      kind: "list",
      id: "lessons",
      title: { en: "What I learned", id: "Yang aku pelajari" },
      items: {
        en: [
          "Rebuilding one app teaches more than starting new ones, because only one thing changes at a time.",
          "Loading and error states are part of the feature, not an extra.",
          "Following a Figma design closely is its own skill: spacing, states, and small details.",
        ],
        id: [
          "Membangun ulang satu aplikasi ngajarin lebih banyak daripada bikin yang baru terus, karena cuma satu hal yang berubah tiap kali.",
          "Status loading dan error itu bagian dari fitur, bukan tambahan.",
          "Mengikuti desain Figma dengan teliti itu skill tersendiri: jarak, status, dan detail kecil.",
        ],
      },
    },
  ],
  gallery: [
    {
      src: "/images/projects/videobelajar/course-list.jpg",
      width: 1440,
      height: 900,
      alt: { en: "VideoBelajar course grid with edit and delete buttons", id: "Grid kursus VideoBelajar dengan tombol edit dan hapus" },
      caption: { en: "Course CRUD (v5)", id: "CRUD kursus (v5)" },
    },
    {
      src: "/images/projects/videobelajar/mobile.jpg",
      width: 780,
      height: 1688,
      phone: true,
      alt: { en: "VideoBelajar home page on a phone", id: "Beranda VideoBelajar di HP" },
      caption: { en: "On a phone", id: "Di HP" },
    },
  ],
};
