# Milestone 6 — Tes akhir & persiapan rilis

## Yang ditambahkan
- **Gambar preview link (OG image)**: muncul waktu link website dibagikan di WhatsApp, LinkedIn, atau X. Ada versi EN dan ID.
- **Ikon**: `icon.svg` (favicon) dan ikon layar utama iPhone, berupa huruf "m." dengan titik biru.
- **`/sitemap.xml`** dan **`/robots.txt`**: peta halaman buat mesin pencari, lengkap dengan pasangan bahasanya.
- **hreflang di semua halaman**: memberi tahu Google kalau `/en/work` dan `/id/work` itu halaman yang sama dalam dua bahasa.
- **JSON-LD Person**: data terstruktur bahwa halaman ini tentang seseorang (nama, pekerjaan, lokasi, GitHub, LinkedIn).
- **Header keamanan**: `X-Frame-Options` (website nggak bisa ditanam di website lain), `nosniff`, `Referrer-Policy`, `Permissions-Policy`.

## Hasil tes
| Tes | Hasil |
|---|---|
| Lighthouse HP | Performance 98–100, Accessibility/Best Practices/SEO **100** |
| Lighthouse desktop | **100** semua |
| axe (aksesibilitas WCAG 2.1 AA), 10 halaman × 2 tema × 2 ukuran | **0 pelanggaran** |
| Error console, gambar rusak, scroll ke samping, link internal | Bersih |

## Bug yang ketemu dan diperbaiki
1. **Label logo dan tombol bahasa nggak cocok dengan teksnya.** Yang kelihatan "m7ynzla." dan "EN / ID", tapi pembaca layar mendengar kalimat lain. Akibatnya orang yang pakai kontrol suara ("klik m7ynzla") gagal. Aturannya: **nama aksesibel harus mengandung teks yang kelihatan.**
2. **Judul lompat dari h1 ke h3** di `/work`. Pembaca layar memakai urutan judul sebagai daftar isi, jadi sekarang kartu project di `/work` pakai h2.
3. **hreflang hilang di halaman dalam.** Metadata `alternates` dari layout *tertimpa*, bukan digabung, oleh halaman. Solusinya: satu helper `localeAlternates()` yang dipakai semua halaman.
4. **`/apple-icon` kena redirect bahasa.** Proxy mengira itu halaman karena nggak punya ekstensi `.png`, jadi sekarang dikecualikan.
5. **Shader bikin HP berat di detik pertama.** Sekarang shader baru mulai saat browser senggang (`requestIdleCallback`). Performance HP naik dari 95 ke 98.

## Yang nggak bisa aku cek dari sini (tolong cek manual)
- Link demo lama: To-Do List, Linktree Dummy, Mission 7.
- LinkedIn dan Instagram kamu: pastikan URL-nya benar.
- **Kirim 1 pesan tes lewat form kontak** setelah live.
- Buka website di **HP kamu sendiri**: cek ombaknya halus atau nggak, dan HP-nya panas atau nggak.

## Pertanyaan latihan
1. Apa bedanya `sitemap.xml` dan `robots.txt`?
2. Kenapa nama aksesibel tombol harus memuat teks yang kelihatan? Siapa yang dirugikan kalau nggak?
3. Kamu beli domain `ahmaddarussalam.dev`. Apa 3 langkah supaya canonical dan preview link ikut pindah? (Lihat README.)
4. Kenapa skor Lighthouse di HP bisa beda tiap kali dijalankan?
