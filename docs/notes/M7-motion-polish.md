# Polish — animasi lebih halus + efek baru

## Yang dihaluskan
| Masalah | Sebelum | Sekarang |
|---|---|---|
| Menu HP | Muncul/hilang mendadak | Fade + geser halus, link muncul satu-satu |
| Lightbox galeri | Muncul mendadak | Fade halus |
| Reveal saat scroll | Gerak linear (kaku) | Kurva *ease-out* (cepat di awal, melambat di akhir) |
| Cahaya ombak ikut mouse | Patah-patah di 30 fps | Berbasis waktu: sama mulusnya di 30 atau 60 fps; desktop yang kuat jalan 60 fps |

## Efek baru
**Desktop & HP**
- **Progress bar** tipis di bawah header, terisi sesuai seberapa jauh kamu scroll.
- **Hero memudar dan tenggelam** pelan saat kamu scroll melewatinya (parallax).
- **Judul section muncul seperti ditarik tirai** dari bawah garis.
- **Screenshot project terbuka** dari bingkai kecil saat masuk layar.
- **Marquee**: pita kalimat yang bergerak pelan di antara section (berhenti saat di-hover).
- **Ganti tema dengan lingkaran** yang menyebar dari tombol ☀/☾.

**Khusus desktop**: kartu project **miring 3D** sedikit mengikuti mouse.

**Khusus HP**
- Cahaya ombak **melayang sendiri**, dan **pindah ke titik yang kamu sentuh**.
- Tombol dan kartu **sedikit mengecil saat ditekan**, jadi terasa responsif di jari.

Semua efek mati kalau *reduced motion* aktif. Itu udah dites.

## Bug yang ketemu: parallax hero nggak jalan
`overflow-hidden` di section hero bikin browser menganggap section itu sebagai "kotak scroll" sendiri. Animasi berbasis scroll lalu membaca scroll kotak itu, yang nggak pernah bergerak, bukan scroll halaman.
Solusinya: `overflow-clip`. Hasil visualnya sama (isi yang keluar batas tetap terpotong), tapi tanpa membuat kotak scroll baru.

## Performa
- Scroll di HP yang diperlambat 4×: **0 frame drop** (frame terburuk 33 ms).
- Lighthouse mobile **90–92** (sebelumnya 95–98), desktop **100**. Sisa beban terbesar ada di proses React memuat halaman, bukan di animasinya.
- Shader cuma jalan 60 fps kalau perangkatnya punya **GPU asli dan CPU ≥ 8 core**. Laptop lemah dan HP tetap 30 fps.

## Pertanyaan latihan
1. Kenapa `overflow-hidden` bisa merusak animasi berbasis scroll, tapi `overflow-clip` nggak?
2. Kenapa gerak berbasis **waktu** (bukan per frame) bikin animasi sama mulusnya di 30 dan 60 fps?
3. Efek lingkaran ganti tema pakai View Transitions. Apa yang terjadi di browser yang belum mendukungnya?
