# Milestone 1 — Fondasi

Catatan ini buat kamu, biar paham *apa* yang dibangun dan *kenapa*. Baca pelan-pelan, buka file yang disebut, dan coba jelasin ulang pakai bahasamu sendiri.

## Yang dibangun

1. **Project Next.js 16** menggantikan HTML statis. Versi lama tetap ada di riwayat git (commit `9a8152d`).
2. **Design token**: semua warna ada di satu tempat (`src/app/globals.css`) sebagai CSS variable.
3. **Dua bahasa** (`/en` dan `/id`) tanpa library tambahan.
4. **Mode gelap/terang** yang diingat dan tidak "berkedip" saat halaman dibuka.
5. **Header** (desktop + menu HP), **footer**, **halaman 404**, dan halaman sementara untuk Work, About, Devlog, Beyond Code.
6. **Hero** versi statis (shader ombak menyusul di Milestone 5).

## Konsep penting (pakai analogi)

### 1. Design token = palet cat yang diberi nama
Daripada menulis `#070b12` di 40 tempat, kita kasih nama: `--bg`. Komponen cuma bilang "pakai warna `bg`".
Ganti tema = ganti isi palet, bukan mengecat ulang rumah. Lihat bagian `[data-theme="light"]` di `globals.css`: cuma variabelnya yang berubah.

### 2. Kenapa tema bisa "berkedip", dan cara mencegahnya
Urutan saat halaman dibuka: **HTML datang → browser menggambar → JavaScript React jalan**.
Kalau pilihan tema baru dibaca oleh React, browser sudah sempat menggambar tema default → kedip.
Solusinya: script kecil di `<head>` (`theme-script.tsx`) yang jalan **sebelum** browser menggambar. Ibaratnya memilih baju sebelum keluar rumah, bukan ganti baju di jalan.

### 3. Server Component vs Client Component
- **Server Component** (default): dirender jadi HTML saat build. Tidak mengirim JavaScript ke browser. Contoh: `header.tsx`, `footer.tsx`, `hero.tsx`.
- **Client Component** (`"use client"` di baris pertama): butuh interaksi di browser (klik, state). Contoh: `theme-toggle.tsx`, `mobile-menu.tsx`, `language-switch.tsx`.
Aturannya: **jadikan client hanya bagian kecil yang butuh interaksi.** Makin sedikit JavaScript, makin cepat di HP.

### 4. Bilingual: kamus + segmen URL
Semua teks ada di `en.json` dan `id.json` dengan kunci yang sama. Halaman memanggil `getDictionary()` lalu menulis `dict.hero.tagline`.
Folder `app/[lang]/` artinya bagian pertama URL (`en`/`id`) jadi parameter. `proxy.ts` mengarahkan `/` ke bahasa yang cocok: pilihan tersimpan (cookie) dulu, lalu bahasa browser.

### 5. Menu HP pakai `<dialog>` bawaan browser
`<dialog>` + `showModal()` otomatis: fokus terkunci di dalam menu, tombol Escape menutup, dan isi halaman di belakang tidak bisa diklik. Kita tidak perlu menulis logika itu sendiri, dan hasilnya lebih aksesibel.

## Cara cek sendiri
- Buka `/en`, klik ikon matahari → mode terang. Refresh: tetap terang (tersimpan di `localStorage`).
- Klik `EN / ID` → teks pindah bahasa, URL jadi `/id`.
- Kecilkan jendela browser < 1024px → muncul tombol menu.
- Tekan Tab sekali di halaman → muncul "Skip to content" (untuk pengguna keyboard).

## Pertanyaan buat menguji pemahamanmu
1. Kalau kamu mau ganti warna aksen biru di kedua tema, file mana yang diubah, dan variabel apa?
2. Kenapa `theme-toggle.tsx` harus Client Component, tapi `footer.tsx` tidak?
3. Apa yang terjadi kalau script tema dipindah dari `<head>` ke akhir `<body>`?
4. Kamu mau menambah teks "Available for work" di hero. Di file mana saja kamu menambahkannya?
