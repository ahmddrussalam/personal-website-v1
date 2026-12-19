# Milestone 4 — Devlog, Beyond Code, About

## Yang dibangun
- **Devlog** (`/devlog`): daftar tulisan, halaman per tulisan, dan 3 tulisan terbaru di Home (section 06).
- **2 tulisan pertama**: "Kenapa aku bangun ulang portfolio dari nol" dan "Halaman 404 yang bilang 200". Keduanya ditulis dari kejadian nyata selama pembuatan website ini.
- **Beyond Code** (`/beyond-code`): galeri masonry + lightbox (masih slot kosong), kartu Inspirations, dan "Beberapa hal kecil".
- **About** (`/about`) versi lengkap: cerita, perjalanan, yang aku pegang, dan ajakan kontak.

## Cara menambah konten sendiri

### Tulisan devlog baru
1. Bikin folder `src/content/devlog/judul-singkat/`.
2. Isi dengan `en.mdx` dan `id.mdx`. Tulis pakai Markdown biasa: `## Judul`, `- daftar`, `**tebal**`, `` `kode` ``, `> kutipan`.
3. Daftarkan di `src/content/devlog/index.ts` (yang terbaru taruh paling atas): slug, tanggal, judul, ringkasan, tag.

### Foto galeri
1. Taruh foto di `public/images/gallery/` (JPG/WebP, idealnya lebar maksimal 2000px).
2. Tambahkan ke `photos` di `src/content/gallery.ts`, lengkap dengan **ukuran asli** (width/height), alt dalam 2 bahasa, dan caption/tempat kalau mau.
3. Begitu ada satu foto, kotak-kotak "Foto segera hadir" otomatis hilang.

## Konsep penting

### 1. MDX = Markdown yang bisa jadi komponen React
`@next/mdx` mengubah file `.mdx` jadi komponen saat build. `src/mdx-components.tsx` menentukan tampilan tiap elemen. Contohnya `## Judul` → `<h2>` dengan font serif.
Analoginya: kamu nulis isi suratnya, kop surat dan formatnya udah disiapin.

### 2. Lightbox pakai `<dialog>` lagi
Sama seperti menu HP: fokus terkunci, Escape menutup, dan saat ditutup **fokus kembali ke foto yang tadi diklik**. Tombol ← → pindah foto. Di HP bisa geser kiri/kanan.

### 3. Masonry pakai CSS `columns`
Bukan library. `columns-2 lg:columns-3` membagi foto ke beberapa kolom seperti koran, dan `break-inside-avoid` mencegah satu foto terbelah dua.

### 4. Bug yang ketemu: kutipan terlalu kecil
`text-[inherit]` di Tailwind ternyata dibaca sebagai **warna**, bukan ukuran font. Jadi kutipan tetap kecil. Solusinya: tulis ukuran fontnya dengan jelas (`text-[1.75rem]`), lalu cek hasilnya dengan mengukur ukuran font yang sebenarnya di browser.

## ⚠️ Tolong review
- **2 tulisan devlog**: ini atas namamu. Apakah nadanya "kamu"? Ada yang mau diganti?
- **Inspirations**: kata-katanya dari ceritamu, aku parafrase. Cek terutama Minji dan Steve Jobs.
- **"Beberapa hal kecil"**: Korea, gym, fotografi/musik, "pengen nyanyi". Masih oke ditampilkan publik?
- **About**: "kerja fisik full-time", dan bootcamp "mungkin cuma 20%". Nyaman ditampilkan?
- Kalau punya **link resmi** (YouTube/Instagram) untuk Inspirations, kirim aja. Nanti muncul sebagai tombol "Kanal resmi".

## Pertanyaan latihan
1. Kamu mau nulis devlog "Belajar SQL minggu pertama". Sebutkan 3 langkahnya.
2. Kenapa gallery butuh width/height asli tiap foto? (Petunjuk: apa yang terjadi pada layout saat gambar belum selesai dimuat?)
3. Apa bedanya `photos: []` dan foto yang ada, dari sisi apa yang ditampilkan halaman?
4. Kenapa foto artis nggak dipakai di Inspirations, padahal gampang dicari di Google?
