# Hooknchill WordPress Theme

Tema toko Hooknchill. Memerlukan WordPress 6.4+ dan PHP 8.0+. WooCommerce diperlukan untuk katalog produk yang terhubung ke database, detail produk, keranjang, dan checkout.

## Instalasi

1. Salin folder `hooknchill` ke `wp-content/themes/` pada instalasi WordPress.
2. Aktifkan tema **Hooknchill** melalui **Tampilan > Tema**.
3. Sebelum memasang WooCommerce, pastikan database dan versi PHP didukung oleh WooCommerce serta plugin gateway/pengiriman yang dipilih. Instalasi repositori ini memakai SQLite; kompatibilitasnya belum diasumsikan dan checkout tidak boleh dibuka sebelum pengujian berhasil.
4. Setelah kompatibel, pasang WooCommerce, atur mata uang Rupiah, zona, lokasi toko, halaman checkout, serta produk/kategori dengan harga, stok, berat, foto, dan deskripsi yang benar.
5. Salin dan aktifkan plugin `wp-content/plugins/hooknchill-operations/` jika ingin menyiapkan tabel custom pesanan dan mutasi stok. Tabelnya belum memiliki CRUD atau integrasi dashboard; lihat README plugin.
6. Pilih halaman beranda statis di **Pengaturan > Membaca**.
7. Buat halaman dengan slug `koleksi`, `pesan-custom`, `manajemen-usaha`, `login-usaha`, `cerita-kami`, `faq`, dan `kontak`, lalu atur navigasi di **Tampilan > Menu**.
8. Atur email kontak, WhatsApp, media sosial resmi, dan jam layanan di **Tampilan > Sesuaikan > Kontak Hooknchill**. Kontak yang belum diisi tidak ditampilkan sebagai informasi palsu.
9. Buat dan tinjau halaman kebijakan privasi, syarat dan ketentuan, pengiriman, pembatalan, retur/refund sebelum menerima pembayaran.
10. Tambahkan foto produk dan thumbnail kategori melalui Media WordPress.

Halaman Koleksi Publik membaca produk WooCommerce yang diterbitkan beserta harga dan ketersediaan aktual. Jika WooCommerce belum aktif atau produk belum ditambahkan, situs menampilkan keadaan kosong dan tidak menggunakan harga/stok contoh.

## Melihat di browser

1. Buat situs lokal WordPress dengan LocalWP, lalu aktifkan WooCommerce.
2. Salin folder tema ini ke `app/public/wp-content/themes/hooknchill` pada situs LocalWP dan aktifkan tema tersebut.
3. Buat halaman dengan slug di atas. Pilih halaman Beranda sebagai halaman statis melalui **Pengaturan > Membaca**.
4. Buka URL situs lokal: `/` untuk beranda, `/shop/` untuk katalog (slug bisa mengikuti pengaturan halaman toko), lalu pilih kartu produk untuk melihat detailnya. `/login-usaha/` membuka login dan `/manajemen-usaha/` membuka area pengelola.
5. Masuk menggunakan akun Administrator atau Shop Manager. Di dashboard, tab Ringkasan, Kasir, Produk & stok, dan Laporan berpindah dalam satu halaman.

## Halaman pengelolaan

Buat halaman WordPress dengan slug `manajemen-usaha` dan `login-usaha` untuk memakai template dashboard serta login. Akses dashboard dibatasi ke administrator atau akun dengan capability `manage_woocommerce` (misalnya peran Shop Manager WooCommerce). Login memakai autentikasi WordPress.

Dashboard, kasir, stok, dan laporan adalah prototipe frontend. Produk dan transaksi contoh, transaksi POS demo, perubahan stok, serta ekspor laporan berjalan di browser dan disimpan di `localStorage`; belum membaca atau menulis data WooCommerce/database. Untuk melihat katalog dan detail produk sesungguhnya, buat produk/kategori WooCommerce dan isi foto produk.

Halaman `pesan-custom` menggunakan template tema dan mengirim detail pesanan ke alamat email admin WordPress. Atur alamat tersebut di **Pengaturan > Umum** dan pastikan hosting mempunyai SMTP/email transactional yang berfungsi. Gambar referensi dibatasi 5 MB (JPG, PNG, WebP), dikirim sebagai lampiran email, lalu dihapus dari folder upload.

Pembayaran dan tarif ongkir belum terintegrasi. Pilih dan uji plugin/provider yang kompatibel sebelum mengaktifkan transaksi; verifikasi status pembayaran melalui callback resmi gateway, jangan menyimpan kredensial di file tema, dan jangan menerima transaksi live sebelum uji berhasil.