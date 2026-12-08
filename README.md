# bingkay

Kartu ucapan AR

## KartaAR 

Prototype terdiri dari:
- `index.html` — landing page, katalog, editor ucapan, dan demo World Tracking (SLAM).
- `public/customer-panel.html` — panel pelanggan.
- `public/admin-panel.html` — panel admin.
- `public/assets/css/` dan `public/assets/js/` — stylesheet dan interaksi untuk tiap halaman.

## Menjalankan

1. `npm install`
2. `npm run dev`



Prototype ini memuat chunk binary melalui jsDelivr CDN; untuk deployment produksi sebaiknya pin versi yang sudah diuji dan host salinan paket yang sesuai lisensi di origin sendiri.

## Batasan demo AR saat ini

- AR memerlukan browser/perangkat mobile yang didukung, HTTPS, izin kamera, WebGL, dan jaringan untuk memuat engine.
- Kartu ditempatkan sekitar 1,15 m di depan posisi kamera awal; belum ada UI tap-to-place atau deteksi plane eksplisit.
- `trackingStatus` dari XR Controller ditampilkan sebagai status tracking. Hasil stabilitas bergantung pada cahaya, tekstur lingkungan, perangkat, dan browser.
- Tidak ada image target, VPS, Maps, atau hand tracking.
- UI pembayaran Mayar dan order tetap simulasi front-end; data lintas halaman memakai `localStorage` pada browser/origin yang sama.
- Panel admin belum memiliki autentikasi server. Jangan gunakan untuk data pelanggan sungguhan.

## Troubleshooting

- Jika kamera ditolak, izinkan akses kamera untuk situs.
- World Tracking memakai kamera belakang dan hanya berjalan pada perangkat mobile/headset yang didukung.
- Untuk melihat kartu, arahkan kamera ke lingkungan dengan tekstur/fitur visual dan gerakkan HP perlahan.
