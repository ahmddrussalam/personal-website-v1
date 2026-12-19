# Polish — animasi lebih halus + efek baru

## Yang dihaluskan
| Masalah | Sebelum | Sekarang |
|---|---|---|
| Menu HP | Muncul/hilang mendadak | Fade + geser halus, link muncul satu-satu |
| Lightbox galeri | Muncul mendadak | Fade halus |
| Reveal saat scroll | Gerak linear (kaku) | Kurva *ease-out* (cepat di awal, melambat di akhir) |
| Cahaya ombak ikut mouse | Patah-patah di 30 fps | Berbasis waktu, jadi geraknya selalu mulus |
| Shader ombak | 30 fps di HP | **60 fps di semua perangkat**, dengan *adaptive quality* (lihat di bawah) |

## Efek baru
**Desktop & HP**
- **Progress bar** tipis di bawah header, terisi sesuai seberapa jauh kamu scroll.
- **Hero memudar dan tenggelam** pelan saat kamu scroll melewatinya (parallax).
- **Judul section muncul seperti ditarik tirai** dari bawah garis.
- **Screenshot project terbuka** dari bingkai kecil saat masuk layar.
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
- Lighthouse mobile **90–92** (sebelumnya 95–98), desktop **100**. (Marquee sempat ditambah lalu dihapus atas permintaan.) Sisa beban terbesar ada di proses React memuat halaman, bukan di animasinya.
- Shader **mengincar 60 fps di semua perangkat**, dan dibatasi 60 juga di layar 120 Hz supaya hemat baterai.
- **Adaptive quality**: tiap 60 frame, shader mengecek berapa frame yang terlambat. Kalau lebih dari sepertiga, **resolusinya diturunkan dulu** (3 tingkat; ombaknya lembut, jadi nggak kelihatan pecah). Baru kalau di resolusi terendah masih berat, fps turun ke 30.
- Hasil tes: scroll seluruh halaman **rata-rata 60 fps** di desktop dan di HP yang diperlambat 4×. Shader juga tetap 60 fps.
- Di devtools kamu bisa lihat tingkatnya di atribut `data-quality` pada `<canvas>`. Contohnya `0@60` artinya resolusi tertinggi di 60 fps.

## Pertanyaan latihan
1. Kenapa `overflow-hidden` bisa merusak animasi berbasis scroll, tapi `overflow-clip` nggak?
2. Kenapa gerak berbasis **waktu** (bukan per frame) bikin animasi sama mulusnya di 30 dan 60 fps?
4. Adaptive quality menurunkan resolusi dulu baru fps. Kenapa urutannya begitu, bukan sebaliknya?
3. Efek lingkaran ganti tema pakai View Transitions. Apa yang terjadi di browser yang belum mendukungnya?
