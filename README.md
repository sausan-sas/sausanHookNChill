# Hooknchill

## Aplikasi yang dijalankan

Folder root adalah instalasi WordPress (`index.php` memuat WordPress). Tema toko berada di `wp-content/themes/hooknchill/`. Aplikasi Next.js di `hooknchill-next/` adalah proyek terpisah dan tidak otomatis dijalankan oleh Apache/XAMPP pada root ini.

## Status fitur toko

- Halaman publik, formulir pesanan custom, dan katalog tema dapat digunakan setelah halaman WordPress disiapkan sesuai README tema.
- Katalog publik memakai data produk WooCommerce yang sesungguhnya; produk contoh dan stok buatan tidak ditampilkan.
- Instalasi lokal menggunakan SQLite. WooCommerce, gateway pembayaran, dan pengiriman harus diuji kompatibilitasnya sebelum checkout diaktifkan.
- Panel kasir/stok/laporan kustom masih prototipe berbasis penyimpanan browser. Jangan menggunakannya sebagai catatan transaksi atau stok produksi.
- Pembayaran dan ongkir belum terintegrasi. Jangan menerima pembayaran melalui checkout sampai gateway, tarif pengiriman, pemberitahuan, refund, dan backup diuji.

## Dokumentasi

- Lihat [README tema Hooknchill](wp-content/themes/hooknchill/README.md) untuk pemasangan, konfigurasi kontak, dan persiapan produk.
- Lihat [BLUEPRINT.md](BLUEPRINT.md) untuk ruang lingkup dan daftar periksa peluncuran.