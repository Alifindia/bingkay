# bingkay

Kartu ucapan AR

## KartaAR — Prototype 3 halaman HTML + 8th Wall WebAR

Prototype terdiri dari:
- `index.html` — landing page, katalog, editor ucapan, dan demo World Tracking (SLAM).
- `public/customer-panel.html` — panel pelanggan.
- `public/admin-panel.html` — panel admin.
- `public/assets/css/` dan `public/assets/js/` — stylesheet dan interaksi untuk tiap halaman.

## Menjalankan

1. `npm install`
2. `npm run dev`
3. Buka URL Vite yang ditampilkan. Panel pelanggan: `/customer-panel.html`; panel admin: `/admin-panel.html`.
4. Untuk kamera, gunakan HP melalui HTTPS atau `localhost`, izinkan kamera belakang, dan pastikan koneksi internet aktif.

## Integrasi 8th Wall

Landing page memuat:
- `@8thwall/engine@0.1.0` sebagai framework XR open-source (MIT).
- `@8thwall/engine-binary@1` sebagai chunk SLAM/World Effects yang dimuat oleh framework.
- Three.js untuk merender kartu 3D di atas kamera.

Saat tombol **Mulai SLAM AR** ditekan, aplikasi menginisialisasi `XR8.XrController` dengan world tracking aktif, menyalakan kamera belakang, dan menempatkan kartu 3D pada pose awal kamera. Objek kemudian tetap berada di koordinat dunia saat kamera bergerak, selama tracking stabil. Teks kartu diperbarui dari kolom penerima dan pesan.

### Catatan lisensi penting

Jangan menyebut seluruh SLAM 8th Wall sebagai open source. Framework engine MIT memang open source, tetapi modul SLAM/World Effects **tidak** termasuk source MIT; modul tersebut didistribusikan sebagai binary dengan lisensi tersendiri. Penggunaan komersial diperbolehkan sebagai bagian dari produk/experience yang lebih luas, dengan tunduk pada ketentuan binary license. Baca:
- https://8thwall.org/docs/open-source/
- https://github.com/8thwall/8thwall/blob/main/packages/engine/README.md
- https://github.com/8thwall/engine/blob/main/LICENSE

Prototype ini memuat chunk binary melalui jsDelivr CDN; untuk deployment produksi sebaiknya pin versi yang sudah diuji dan host salinan paket yang sesuai lisensi di origin sendiri.

## Batasan demo AR saat ini

- AR memerlukan browser/perangkat mobile yang didukung, HTTPS, izin kamera, WebGL, dan jaringan untuk memuat engine.
- Kartu ditempatkan sekitar 1,15 m di depan posisi kamera awal; belum ada UI tap-to-place atau deteksi plane eksplisit.
- `trackingStatus` dari XR Controller ditampilkan sebagai status tracking. Hasil stabilitas bergantung pada cahaya, tekstur lingkungan, perangkat, dan browser.
- Tidak ada image target, VPS, Maps, atau hand tracking.
- UI pembayaran Mayar dan order tetap simulasi front-end; data lintas halaman memakai `localStorage` pada browser/origin yang sama.
- Panel admin belum memiliki autentikasi server. Jangan gunakan untuk data pelanggan sungguhan.

## Troubleshooting

- Jika tombol menampilkan “Memuat 8th Wall Engine”, tunggu unduhan selesai dan periksa koneksi/CDN.
- Jika kamera ditolak, izinkan akses kamera untuk situs.
- World Tracking memakai kamera belakang dan hanya berjalan pada perangkat mobile/headset yang didukung.
- Untuk melihat kartu, arahkan kamera ke lingkungan dengan tekstur/fitur visual dan gerakkan HP perlahan.
