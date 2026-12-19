import type { CaseStudy } from "./types";

export const myzflow: CaseStudy = {
  slug: "myzflow",
  role: { en: "Idea, product decisions, AI-assisted build", id: "Ide, keputusan produk, dibangun dengan bantuan AI" },
  status: { en: "Live · App 1 of 5", id: "Live · Aplikasi 1 dari 5" },
  sections: [
    {
      kind: "text",
      id: "problem",
      title: { en: "The problem", id: "Masalahnya" },
      paragraphs: {
        en: [
          "Small Indonesian shops (toko kelontong, sembako) sell, buy stock, give customers credit and owe suppliers money, often all tracked by memory or in a notebook. It's easy to mix up three very different numbers: what you sold, the cash you actually received, and what you really earned.",
          "MyzFlow keeps those numbers apart. One app, one backend and one database serve the phone at the counter and the laptop at home, so a sale recorded on the phone shows up on the laptop immediately.",
        ],
        id: [
          "Toko kecil seperti toko kelontong dan sembako jualan, belanja stok, ngasih utang ke pelanggan, dan punya utang ke supplier. Sering semuanya cuma diingat atau dicatat di buku. Gampang banget ketuker tiga angka yang beda jauh: berapa yang terjual, berapa uang yang benar-benar masuk, dan berapa untung sebenarnya.",
          "MyzFlow memisahkan angka-angka itu. Satu aplikasi, satu backend, dan satu database melayani HP di meja kasir dan laptop di rumah. Penjualan yang dicatat di HP langsung muncul di laptop.",
        ],
      },
    },
    {
      kind: "list",
      id: "features",
      title: { en: "What it does", id: "Fiturnya" },
      items: {
        en: [
          "Cashier screen with barcode-scanner input, multi-level units (sell rice per ons, kg or sack), mixed payments and printable receipts",
          "Purchasing and an inventory ledger, with low-stock and out-of-stock alerts",
          "One cash book: sales, purchases and debt payments post to it automatically",
          "Customer credit and supplier debt, with partial payments and due-date reminders",
          "Daily to yearly reports: revenue, cost of goods sold, gross profit, CSV and PDF export",
          "Audit log, recoverable trash, Indonesian and English UI, Rupiah or US Dollar, light and dark mode",
        ],
        id: [
          "Layar kasir yang bisa baca barcode scanner, satuan bertingkat (jual beras per ons, kg, atau karung), pembayaran campuran, dan struk yang bisa dicetak",
          "Pembelian dan catatan stok, dengan peringatan stok menipis dan habis",
          "Satu buku kas: penjualan, pembelian, dan pembayaran utang masuk otomatis",
          "Piutang pelanggan dan utang supplier, dengan cicilan dan pengingat jatuh tempo",
          "Laporan harian sampai tahunan: omzet, HPP, laba kotor, ekspor CSV dan PDF",
          "Log aktivitas, tempat sampah yang bisa dipulihkan, UI Indonesia dan Inggris, Rupiah atau Dolar AS, mode terang dan gelap",
        ],
      },
    },
    {
      kind: "pairs",
      id: "challenges",
      title: { en: "Hard parts, and how the app handles them", id: "Bagian sulit, dan cara aplikasinya menanganinya" },
      intro: {
        en: "These are the problems that make a money app hard. I'm still learning exactly how each solution works, line by line.",
        id: "Ini masalah-masalah yang bikin aplikasi keuangan susah. Aku masih belajar cara kerja tiap solusinya, baris demi baris.",
      },
      pairs: [
        {
          problem: { en: "Money that doesn't add up", id: "Uang yang hitungannya nggak cocok" },
          solution: {
            en: "Money is stored as whole numbers in the smallest unit (rupiah or cents), never as decimals. Every movement lives in one cash ledger, and balances are never stored: they are always calculated as money in minus money out.",
            id: "Uang disimpan sebagai bilangan bulat dalam satuan terkecil (rupiah atau sen), nggak pernah desimal. Semua pergerakan uang ada di satu buku kas, dan saldo nggak pernah disimpan: selalu dihitung dari uang masuk dikurangi uang keluar.",
          },
        },
        {
          problem: { en: "Fixing a sale without hiding the mistake", id: "Mengoreksi penjualan tanpa menghapus jejak" },
          solution: {
            en: "Editing a sale cancels the original and records a corrected copy in one database transaction. Either both happen or neither does, and both stay visible in the audit trail.",
            id: "Mengedit penjualan berarti membatalkan yang lama dan mencatat salinan yang benar dalam satu transaksi database. Dua-duanya terjadi atau nggak sama sekali, dan dua-duanya tetap kelihatan di log.",
          },
        },
        {
          problem: { en: "Two cashiers selling the last item", id: "Dua kasir menjual barang terakhir" },
          solution: {
            en: "Stock changes with a single conditional update that only succeeds if stock stays at zero or above. If any line in a sale is short, nothing in that sale is saved.",
            id: "Stok diubah dengan satu perintah update bersyarat yang cuma berhasil kalau stok tetap nol atau lebih. Kalau ada satu barang yang kurang, seluruh penjualan itu batal disimpan.",
          },
        },
        {
          problem: { en: "A sale at 23:30 landing on the wrong day", id: "Penjualan jam 23.30 masuk ke hari yang salah" },
          solution: {
            en: "Times are stored in UTC, and days, weeks and months are calculated in the store's own time zone (WIB, WITA or WIT).",
            id: "Waktu disimpan dalam UTC, lalu hari, minggu, dan bulan dihitung pakai zona waktu toko (WIB, WITA, atau WIT).",
          },
        },
        {
          problem: { en: "A phone at the counter, not a laptop", id: "Di meja kasir pakainya HP, bukan laptop" },
          solution: {
            en: "On phones, tables become card lists, and navigation moves to a drawer and a bottom tab bar.",
            id: "Di HP, tabel berubah jadi daftar kartu, dan navigasi pindah ke menu laci dan tab bar bawah.",
          },
        },
      ],
    },
    {
      kind: "list",
      id: "architecture",
      title: { en: "Under the hood", id: "Di balik layar" },
      items: {
        en: [
          "Next.js App Router: Server Components render data, Server Actions handle changes",
          "Business logic lives in services that know nothing about HTTP, and validate their own input with Zod",
          "Every query is scoped to the signed-in store; a test proves one store can't read another store's data",
          "PostgreSQL with Drizzle ORM; PGlite (Postgres in WebAssembly) for local development and tests",
          "Hand-rolled sessions: scrypt password hashing and an HttpOnly cookie",
          "5 Vitest suites run the business rules against a real in-memory database",
        ],
        id: [
          "Next.js App Router: Server Component menampilkan data, Server Action menangani perubahan",
          "Logika bisnis ada di service yang nggak tahu soal HTTP, dan memvalidasi input-nya sendiri pakai Zod",
          "Tiap query dibatasi ke toko yang sedang login; ada test yang membuktikan satu toko nggak bisa baca data toko lain",
          "PostgreSQL dengan Drizzle ORM; PGlite (Postgres di WebAssembly) untuk development lokal dan test",
          "Sistem login bikinan sendiri: hash password scrypt dan cookie HttpOnly",
          "5 suite Vitest menguji aturan bisnis di database sungguhan di memori",
        ],
      },
    },
    {
      kind: "note",
      id: "role",
      title: { en: "My honest role", id: "Peranku, jujur" },
      paragraphs: {
        en: [
          "MyzFlow was my idea, and I directed the build with Claude Code. A lot of the code was written by AI while I was still learning frontend, so right now I can't explain every part of the backend.",
          "That gap is my study plan: how the login works, why balances are calculated instead of stored, and why a sale is saved as one transaction. Then a security review of my own app.",
        ],
        id: [
          "MyzFlow itu ideku, dan aku mengarahkan pembuatannya pakai Claude Code. Banyak kodenya ditulis AI waktu aku masih belajar frontend, jadi sekarang aku belum bisa menjelaskan semua bagian backend-nya.",
          "Celah itu jadi rencana belajarku: cara login bekerja, kenapa saldo dihitung dan bukan disimpan, dan kenapa satu penjualan disimpan sebagai satu transaksi. Habis itu, review keamanan aplikasiku sendiri.",
        ],
      },
    },
    {
      kind: "list",
      id: "lessons",
      title: { en: "What I learned", id: "Yang aku pelajari" },
      items: {
        en: [
          "AI can build faster than I can understand. Closing that gap is the real work.",
          "Clear written rules (PROJECT_SPEC.md, AGENTS.md) give the AI clear boundaries.",
          "Tests are how I check code I didn't type myself.",
        ],
        id: [
          "AI bisa membangun lebih cepat daripada aku memahami. Menutup celah itu adalah kerja yang sebenarnya.",
          "Aturan yang ditulis jelas (PROJECT_SPEC.md, AGENTS.md) bikin AI punya batasan yang jelas.",
          "Test adalah caraku mengecek kode yang bukan aku ketik sendiri.",
        ],
      },
    },
  ],
  gallery: [
    {
      src: "/images/projects/myzflow/sales.png",
      width: 1440,
      height: 900,
      alt: { en: "MyzFlow sales list with totals and payment methods", id: "Daftar penjualan MyzFlow dengan total dan metode pembayaran" },
      caption: { en: "Sales", id: "Penjualan" },
    },
    {
      src: "/images/projects/myzflow/report-monthly.png",
      width: 1440,
      height: 900,
      alt: { en: "MyzFlow monthly report with revenue, cost of goods and profit", id: "Laporan bulanan MyzFlow dengan omzet, HPP, dan laba" },
      caption: { en: "Monthly report", id: "Laporan bulanan" },
    },
    {
      src: "/images/projects/myzflow/mobile-cashier.png",
      width: 780,
      height: 1688,
      phone: true,
      alt: { en: "MyzFlow cashier screen on a phone", id: "Layar kasir MyzFlow di HP" },
      caption: { en: "Cashier on a phone", id: "Kasir di HP" },
    },
    {
      src: "/images/projects/myzflow/mobile-dashboard.png",
      width: 780,
      height: 1688,
      phone: true,
      alt: { en: "MyzFlow dashboard on a phone", id: "Dashboard MyzFlow di HP" },
      caption: { en: "Dashboard on a phone", id: "Dashboard di HP" },
    },
  ],
};
