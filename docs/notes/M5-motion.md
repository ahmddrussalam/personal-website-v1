# Milestone 5 — Animasi

## Yang dibangun
| Efek | Di mana | Teknologi |
|---|---|---|
| Ombak laut bergerak | Latar hero | **WebGL shader** buatan sendiri (`ocean-shader.tsx`), tanpa library |
| Intro logo (<1 detik) | Kunjungan pertama per sesi | CSS + script kecil di `<head>` |
| Teks hero muncul berurutan | Hero | CSS `@keyframes` |
| Konten muncul saat di-scroll | Semua section | CSS **scroll-driven animation** (tanpa JavaScript) |
| Smooth scroll | Desktop saja | **Lenis** |
| Kursor lingkaran + label "View" | Desktop saja | `cursor.tsx` |
| Tombol magnetik | Tombol di hero | `magnetic.tsx` |
| Transisi halaman + gambar "terbang" ke case study | Semua halaman | React **`<ViewTransition>`** bawaan |

**Library baru cuma satu: Lenis.** Motion dan GSAP nggak dipakai, karena semua kebutuhannya bisa dipenuhi CSS dan fitur bawaan React/browser.

## Aturan performa (kenapa tetap ringan di HP)
1. **Shader digambar di resolusi kecil**: 50% di desktop, 35% di HP. Gambarnya memang lembut, jadi nggak kelihatan pecah.
2. **30 fps**. Ombaknya bergerak pelan, jadi 60 fps cuma buang baterai.
3. **Berhenti total** kalau hero nggak kelihatan di layar, atau tab-nya disembunyikan.
4. **Lenis dan kursor hanya untuk mouse.** HP tetap pakai scroll bawaan yang memang udah nyaman.
5. **Reveal tanpa JavaScript.** Browser yang belum mendukung langsung menampilkan konten, jadi nggak ada konten yang "nyangkut tersembunyi".

Hasil tes (HP disimulasikan 4× lebih lambat): halaman tetap 60 fps dan LCP sekitar 0,24 detik.

## Reduced motion
Kalau pengunjung mengaktifkan "kurangi gerakan" di HP/laptopnya, efeknya: shader jadi **1 gambar diam**, intro, kursor, Lenis, dan reveal mati, dan transisi halaman langsung tanpa animasi. Sudah dites: beban CPU turun ke sekitar 1 ms per 2 detik.

## Konsep penting

### 1. Shader = program kecil yang jalan per piksel di GPU
Bayangkan setiap piksel bertanya: "di posisi (x, y) dan detik ke-t, aku warna apa?". Jawabannya dihitung pakai *noise* (angka acak yang halus). Noise-nya digeser pelan seiring waktu, jadi kelihatan seperti air yang bergerak. Warnanya diambil dari CSS variable `--ocean-deep` dan `--ocean-light`, makanya ikut berubah saat tema diganti.

### 2. Scroll-driven animation
`animation-timeline: view()` artinya: "jalankan animasi ini berdasarkan posisi elemen di layar, bukan berdasarkan waktu". Elemen yang masuk layar bergerak dari transparan ke terlihat. Semuanya dikerjakan browser, nol JavaScript.

### 3. View Transitions
Saat pindah halaman, browser memotret halaman lama dan halaman baru, lalu menganimasikan perpindahannya. Gambar project yang diberi **nama sama** di kartu dan di case study (`cover-myzflow`) akan "terbang" dari posisi lama ke posisi baru.
Catatan: tombol Back browser memang **tidak** dianimasikan. Itu disengaja oleh React, supaya posisi scroll dan isi form nggak hilang.

### 4. Kenapa kursor custom nggak menggantikan kursor asli
Kursor asli tetap ada. Lingkaran itu cuma hiasan, jadi kalau JavaScript gagal atau pengguna pakai alat bantu, tidak ada yang rusak.

## Pertanyaan latihan
1. Kenapa shader berhenti saat kamu scroll ke bawah? Apa untungnya buat pengunjung?
2. Kamu mau ombaknya bergerak lebih cepat. Angka mana di `ocean-shader.tsx` yang diubah? (Petunjuk: cari `uTime`.)
3. Apa yang terjadi di browser yang belum mendukung `animation-timeline`? Kenapa itu aman?
4. Kenapa Lenis nggak dipakai di HP?
