# Milestone 2 — Halaman Home

## Yang dibangun

Home sekarang punya 7 bagian: **Hero → 01 Karya → 02 Tantangan 5 Aplikasi → 03 Tentang → 04 Cara Kerja → 05 Skill → 06 Kontak**.

| Bagian | Isinya diambil dari |
|---|---|
| Karya | `src/content/projects.ts` |
| Tantangan 5 Aplikasi | project yang punya `challenge: true` |
| Cara Kerja | `src/content/workflow.ts` |
| Skill | `src/content/skills.ts` |
| Teks lainnya | `src/i18n/dictionaries/*.json` |

Devlog terbaru belum tampil di Home. Bagian itu baru muncul setelah ada tulisan (Milestone 4).

## Konsep penting

### 1. Pisahkan data dari tampilan
Komponen `work-section.tsx` nggak tahu apa itu MyzFlow. Dia cuma bilang: "untuk tiap project di daftar, gambar kartunya".
Ibaratnya cetakan kue: kamu ganti adonan (data), cetakannya (komponen) tetap.
Mau menambah project ke-3? Cukup tambah satu objek di `projects.ts`. Nggak perlu menyentuh komponen.

### 2. Tantangan 5 Aplikasi menghitung dirinya sendiri
`challenge.ts` menyaring project yang `challenge: true`. Begitu project kedua ditandai, angka di hero berubah jadi 2/5, kotak kedua di section Tantangan terisi, dan label "Terbaru" ikut pindah. Semua dari **satu sumber kebenaran**.

### 3. Form kontak: kenapa pakai `fetch`, bukan `<form action>` biasa
Form lama mengirim lalu **pindah ke halaman Formspree**. Sekarang:
1. Validasi dulu di browser (nama ≥ 2 huruf, email valid, pesan ≥ 10 huruf).
2. Kalau ada yang salah: pesan merah di bawah kolomnya, dan kursor langsung pindah ke kolom pertama yang salah.
3. Kalau valid: kirim pakai `fetch` dengan header `Accept: application/json`. Header ini membuat Formspree membalas dengan data, bukan halaman.
4. Selama mengirim, tombolnya dikunci supaya pesan nggak terkirim dua kali.
5. Hasilnya diumumkan di kotak `role="status"`, jadi pembaca layar ikut mendengarnya.

**Anti-spam (honeypot):** ada kolom tersembunyi bernama `_gotcha`. Manusia nggak melihatnya, tapi bot biasanya mengisi semua kolom. Kalau kolom itu terisi, Formspree membuang pesannya.

> ⚠️ Validasi di browser itu demi kenyamanan, **bukan keamanan**. Orang bisa mengirim langsung ke Formspree tanpa lewat form ini. Penyaringan yang sebenarnya terjadi di server Formspree.

### 4. Gambar ganti otomatis sesuai tema
MyzFlow punya screenshot gelap dan terang. Dua-duanya ditulis di HTML, lalu CSS menyembunyikan salah satunya. Gambar yang tersembunyi tidak diunduh browser, karena `next/image` memakai *lazy loading*.

## Yang perlu kamu cek
- **Kirim 1 pesan tes lewat form di preview**, lalu cek email kamu. Aku sengaja nggak mengirim pesan sungguhan dari sini. Yang aku tes cuma dengan respons Formspree tiruan.
- Baca teks **Tentang** dan **Cara Kerja** dalam dua bahasa. Kalau ada kalimat yang bukan "kamu banget", ganti langsung di file-nya, atau bilang ke aku.

## Pertanyaan latihan
1. Kamu selesai bikin app ke-2, namanya "Kasbon". Apa saja yang perlu ditambah supaya muncul di Karya *dan* tantangan jadi 2/5?
2. Kenapa tombol "Kirim" dikunci selama mengirim?
3. Seseorang mengirim pesan berisi 3 huruf langsung ke URL Formspree. Apakah validasi di form kita bisa mencegahnya? Kenapa?
4. Di `skills.ts` ada aturan "pindahkan skill ke grup atas hanya kalau sudah benar". Kenapa aturan ini penting buat portfolio?
