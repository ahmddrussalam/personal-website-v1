# Milestone 3 — Halaman Work & Case Study

## Yang dibangun
- **`/work`**: dua project unggulan + **Eksperimen awal** (To-Do List, Linktree Dummy, Calculator, JS Journey).
- **`/work/myzflow`** dan **`/work/videobelajar`**: case study lengkap. Isinya masalah, fitur, bagian sulit dan solusinya, di balik layar, peran jujur, yang dipelajari, galeri, dan link ke project berikutnya.
- URL yang nggak ada (misal `/en/work/ngasal`) sekarang mengembalikan **status 404 beneran**.

## Konsep penting

### 1. Satu template, banyak case study
Isi case study ada di `src/content/case-studies/*.ts`. Bentuknya daftar **blok**: `text`, `list`, `pairs` (masalah → solusi), `timeline` (versi), dan `note` (catatan jujur).
`case-section.tsx` memilih tampilan sesuai jenis bloknya. Mau bikin case study app ke-2? Bikin file baru dengan blok-blok yang sama, lalu daftarkan di `case-studies/index.ts`.

### 2. Halaman dinamis yang tetap statis
Folder `work/[slug]` artinya satu halaman untuk banyak URL. `generateStaticParams()` memberi tahu Next.js daftar slug-nya, jadi semua halaman dibuat **saat build**, bukan saat dikunjungi.
`dynamicParams = false` artinya: slug di luar daftar itu langsung 404.

### 3. Kenapa `cacheComponents` dimatikan (keputusan teknis)
Template Next 16 menyalakan *Cache Components*. Fitur itu bagus untuk halaman yang datanya berubah-ubah. Masalahnya, dengan fitur itu halaman yang nggak ada malah dikirim dengan status **200**, bukan 404 (*soft 404*).
Website ini 100% statis, jadi fiturnya nggak memberi manfaat. Mematikannya bikin status 404 jadi benar, dan aturan main Next.js jadi lebih sederhana buat dipelajari.
> Pelajaran: default dari template bukan berarti pilihan terbaik untuk project-mu. Pahami dulu fungsinya, baru putuskan.

### 4. Bug yang ketemu waktu testing
Di halaman 404, tombol ganti bahasa melakukan *prefetch* ke halaman 404 versi bahasa lain, lalu Next.js terjebak redirect berulang (`ERR_TOO_MANY_REDIRECTS` di console). Klik-nya tetap jalan, tapi console jadi kotor.
Solusinya: `prefetch={false}` di `language-switch.tsx`. Tombol itu jarang diklik, jadi kehilangan prefetch nggak terasa.

## ⚠️ Tolong review (ini kata-katamu di depan recruiter)
Bagian ini aku tulis dari ceritamu dan isi repo. Cek apakah 100% benar:
- **MyzFlow → "Peranku, jujur"**: "MyzFlow itu ideku, dan aku mengarahkan pembuatannya pakai Claude Code…"
- **MyzFlow → "Masalahnya"**: gambaran toko kecil yang mencatat di buku. Apakah ini memang alasanmu bikin MyzFlow?
- **VideoBelajar → Peran**: "Project bootcamp solo, dari brief Figma". Apakah kamu juga pakai AI di sini? Kalau iya, sebaiknya ditulis.
- **"Yang aku pelajari"** di kedua case study.

## Pertanyaan latihan
1. Kamu mau menambah screenshot ke galeri MyzFlow. File mana yang diubah, dan apa yang wajib diisi?
2. Apa bedanya `src/app/[lang]/work/page.tsx` dan `src/app/[lang]/work/[slug]/page.tsx`?
3. Kenapa soft 404 (status 200 untuk halaman yang nggak ada) bisa jadi masalah buat SEO dan analytics?
4. Coba jelasin dengan bahasamu sendiri "Dua kasir menjual barang terakhir" di case study MyzFlow. Kalau belum bisa, itu PR belajar backend pertamamu.
