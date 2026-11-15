# Blueprint Website Hooknchill

*Toko online kerajinan rajut: tas selempang, amigurumi, dompet, dan tempat laptop*

## 1. Ringkasan Proyek

| **Item** | **Keterangan** |
|---|---|
| Nama website | Hooknchill |
| Tagline usulan | Rajut santai, karya penuh cerita |
| Jenis website | Toko online produk rajut handmade dengan pesanan siap jual dan custom |
| Kategori produk | Tas selempang rajut, amigurumi, dompet rajut, tempat laptop rajut |
| Target pengunjung | Pencari hadiah unik dan penyuka produk handmade; rentang usia 17–40 tahun sebagai sasaran awal |
| Tujuan utama | Menampilkan produk dengan menarik, memudahkan pemesanan (termasuk custom), dan membangun brand yang hangat |
| Nilai jual (USP) | Buatan tangan, pilihan warna/ukuran sesuai ketersediaan, bahan dan pengerjaan dijelaskan transparan |

Arti nama: Hook (hakpen/kait rajut) + n + Chill (santai). Brand ini membawa kesan bahwa merajut itu menenangkan dan hasilnya bisa dipakai sehari-hari. Klaim seperti “100% handmade”, “tahan lama”, atau “bahan nyaman” hanya digunakan jika sesuai dengan produk yang dijual.

**Kondisi proyek:** repositori saat ini sudah menggunakan WordPress dan memiliki konfigurasi SQLite. Blueprint ini menjadikan WordPress sebagai arah implementasi awal; kompatibilitas SQLite dengan WooCommerce dan plugin yang dipilih harus diuji sebelum peluncuran. Jangan menganggap fitur toko atau integrasi tertentu sudah terpasang.

## 2. Tujuan dan Indikator Keberhasilan

1. Pengunjung memahami dalam 5 detik bahwa ini toko produk rajut handmade.
2. Pengunjung dapat menemukan produk dan mulai memesan tanpa langkah yang tidak perlu.
3. Kepercayaan dibangun melalui foto asli, informasi produk yang jelas, kebijakan yang mudah ditemukan, dan ulasan pelanggan yang nyata.
4. Catat pengunjung, tampilan produk, mulai checkout, checkout berhasil, dan pertanyaan custom. Tetapkan target konversi dan target pesanan setelah tersedia data awal; tinjau bulanan tanpa mengumpulkan data pribadi yang tidak diperlukan.

## 3. Identitas Visual

**Nuansa:** hangat, lembut, cozy, handmade, tetap rapi dan modern.

**Palet warna (usulan; uji kontras teks sebelum digunakan)**

| **Peran**      | **Warna**       | **Kode** |
|----------------|-----------------|----------|
| Latar utama    | Krem lembut     | \#FBF5EC |
| Warna utama    | Terakota lembut | \#C8684F |
| Warna sekunder | Hijau sage      | \#9CAF88 |
| Aksen          | Kuning mentega  | \#F2D98D |
| Teks           | Cokelat tua     | \#3B2A22 |

**Tipografi:** judul memakai font berkarakter lembut (misalnya Fraunces atau Playfair Display), teks isi memakai font bersih (misalnya Poppins atau DM Sans). Sediakan fallback sistem dan hindari memuat terlalu banyak variasi font.

**Gaya visual:** foto produk dengan latar kain linen atau kayu dan pencahayaan alami. Gunakan elemen dekoratif berupa garis jahitan putus-putus, ikon gulungan benang dan hakpen, serta sudut kartu membulat secukupnya agar isi tetap mudah dibaca.

**Gaya bahasa:** ramah, santai, dan hangat. Contoh: "Dirajut satu per satu, dengan sabar dan sepenuh hati."

**Aksesibilitas:** kontras warna teks yang memadai, navigasi dapat digunakan dengan keyboard, label formulir jelas, teks alternatif foto informatif, fokus keyboard terlihat, dan tombol memiliki nama yang dapat dipahami pembaca layar.

## 4. Struktur Website (Sitemap)

- Beranda
- Koleksi dan kategori produk
- Detail produk
- Pesan custom
- Keranjang dan checkout sebagai tamu
- Status pesanan / cara menghubungi toko
- Cerita Kami
- FAQ dan panduan perawatan
- Kontak
- Kebijakan privasi, syarat dan ketentuan, serta kebijakan pengiriman/pembatalan/retur
- Blog / Tips Rajut dan galeri/testimoni (tahap berikutnya jika konten siap)

**Navigasi utama (header):** Beranda, Koleksi (4 kategori), Pesan Custom, Cerita Kami, FAQ, Kontak, pencarian, dan keranjang. Pastikan navigasi tetap ringkas dan nyaman digunakan di ponsel.

**Footer:** logo dan deskripsi singkat, tautan cepat, kontak resmi (WhatsApp/email), media sosial yang aktif, metode pembayaran yang benar-benar tersedia, serta tautan kebijakan dan informasi toko.

## 5. Rancangan Tiap Halaman

### 5.1 Beranda

1.  Hero: foto besar produk unggulan, judul "Hooknchill: Kerajinan Rajut Handmade", dua tombol (Lihat Koleksi, Pesan Custom).

2.  Kategori pilihan: empat kartu besar (Tas Selempang, Amigurumi, Dompet, Tempat Laptop) dengan foto dan tombol.

3.  Produk terlaris / terbaru: carousel 4 sampai 8 produk.

4.  Mengapa Hooknchill: 3 sampai 4 keunggulan yang dapat dibuktikan, misalnya proses handmade dan opsi custom yang tersedia.

5.  Proses pembuatan: 4 langkah bergambar (pilih desain, pilih warna, dirajut, dikirim).

6.  Testimoni pelanggan: 3 kartu ulasan dengan foto.

7.  Galeri pilihan; gunakan tautan atau konten yang disetujui pemiliknya. Jangan bergantung pada embed media sosial agar halaman tetap cepat.

8.  Ajakan bertindak akhir: banner "Punya ide produk rajut sendiri? Pesan custom sekarang".

### 5.2 Halaman Koleksi / Kategori

- Judul kategori dan deskripsi singkat.

- Filter: kategori, rentang harga, warna, ukuran, ketersediaan (ready stock atau pre-order).

- Urutkan: terbaru, terlaris, harga terendah, harga tertinggi.

- Grid produk yang menyesuaikan layar (misalnya 4 kolom desktop dan 2 kolom ponsel), dengan pagination atau pemuatan bertahap jika katalog bertambah.

- Kartu produk: foto utama, nama, harga, label status yang akurat, dan tautan ke detail. Tombol tambah cepat hanya ditampilkan jika varian wajib sudah dapat dipilih dengan jelas; jangan mengandalkan hover untuk fungsi penting.

### 5.3 Halaman Detail Produk

- Galeri foto (4 sampai 6 foto, ada zoom, foto close-up tekstur rajutan, dan foto saat dipakai).

- Nama produk, harga, status stok/ketersediaan, dan rating hanya jika sudah ada ulasan yang sah.

- Pilihan varian/jumlah dan tombol "Tambah ke Keranjang" serta "Tanya via WhatsApp". Tampilkan harga final, stok, dan estimasi pengerjaan dengan jelas.

- Tab informasi: Deskripsi, Bahan dan Ukuran, Perawatan, Pengiriman.

- Estimasi waktu pengerjaan (untuk produk pre-order).

- Ulasan pelanggan yang dimoderasi; tandai ulasan pembelian terverifikasi jika mekanismenya tersedia.

- Produk terkait.

### 5.4 Pesan Custom

Halaman untuk pesanan sesuai keinginan, misalnya amigurumi karakter, tas dengan inisial, atau warna tertentu.

Formulir berisi: nama, kontak WhatsApp, jenis produk, ukuran, pilihan warna, jumlah, deskripsi ide, unggah gambar referensi opsional, tanggal dibutuhkan, dan kisaran anggaran. Tampilkan penjelasan alur, estimasi waktu respons, ketentuan DP/pembatalan, serta pemberitahuan penggunaan data. Batasi jenis dan ukuran file unggahan, validasi di server, dan jangan meminta data sensitif yang tidak diperlukan.

### 5.5 Keranjang dan Checkout

- Ringkasan produk/varian, ubah jumlah, hapus item, dan kode voucher bila promosi sudah dikonfigurasi.

- Checkout sebagai tamu; kumpulkan nama penerima, nomor kontak, alamat lengkap, kode pos, dan catatan pengiriman seperlunya. Akun pelanggan tidak wajib untuk membeli.

- Pilihan kurir dan ongkir hanya dari layanan yang benar-benar didukung penyedia integrasi. Tampilkan asal, tujuan, layanan, estimasi, berat, dan biaya sebelum pembayaran.

- Metode pembayaran melalui penyedia pembayaran yang dipilih (misalnya transfer bank atau QRIS jika didukung). Jangan menyimpan data kartu; status pembayaran harus diverifikasi melalui callback/webhook penyedia, bukan hanya dari halaman kembali atau bukti kirim pelanggan.

- Tampilkan rincian total akhir (produk, diskon, ongkir, dan biaya/pajak yang berlaku) sebelum pelanggan mengonfirmasi pembayaran. Halaman konfirmasi berisi nomor pesanan, rincian, status, dan instruksi berikutnya. Kirim konfirmasi ke pelanggan dan admin; sediakan cara melanjutkan jika email/WhatsApp gagal.

### 5.6 Cerita Kami

Kisah awal Hooknchill, foto pembuat, nilai brand (sabar, hangat, berkualitas), dan proses di balik satu produk rajut.

### 5.7 Blog / Tips Rajut

Artikel seperti cara merawat produk rajut, inspirasi padu padan tas rajut, tutorial dasar amigurumi, dan ide hadiah. Berguna untuk SEO dan menarik pengunjung baru.

### 5.8 Galeri dan Testimoni

Foto pelanggan memakai produk, tangkapan ulasan, dan video singkat proses merajut. Minta izin sebelum memublikasikan foto, nama, atau ulasan pelanggan.

### 5.9 FAQ

Pertanyaan umum: lama pengerjaan, bahan yang dipakai, cara mencuci, kebijakan retur, cara pembayaran, pengiriman, dan pemesanan dalam jumlah banyak (suvenir).

### 5.10 Kontak

Tombol WhatsApp, email, tautan media sosial, jam layanan, dan formulir pesan singkat dengan pemberitahuan privasi. Peta ditambahkan hanya jika ada lokasi fisik yang memang dibuka untuk pelanggan.

## 6. Rincian Produk

Harga berikut hanya perkiraan awal dan perlu disesuaikan dengan biaya bahan dan waktu pengerjaan.

### 6.1 Tas Selempang Rajut

- **Model:** mini sling bag, bucket bag, tas kotak, tas bunga/granny square.

- **Bahan:** benang katun, milky cotton, atau polyester; lapisan dalam kain; tali rajut atau tali rantai.

- **Varian:** warna (krem, sage, terakota, hitam, pastel) dan ukuran (S, M).

- **Detail:** resleting atau kancing, saku dalam, panjang tali bisa diatur.

- **Perkiraan harga:** Rp85.000 sampai Rp250.000.

### 6.2 Amigurumi

- **Model:** hewan (kucing, kelinci, beruang), karakter orisinal, buket bunga amigurumi, gantungan kunci.

- **Bahan:** benang katun atau milky cotton lembut, isian dakron silikon, mata keamanan.

- **Varian:** ukuran (5 cm gantungan, 15 cm, 25 cm) dan warna.

- **Layanan tambahan:** nama atau inisial, kemasan hadiah, kartu ucapan.

- **Perkiraan harga:** Rp35.000 sampai Rp300.000 sesuai ukuran dan kerumitan.

### 6.3 Dompet Rajut

- **Model:** dompet koin, dompet kartu, dompet panjang, pouch serbaguna.

- **Bahan:** benang katun dengan lapisan dalam kain agar kuat.

- **Varian:** warna dan motif (polos, bunga, garis).

- **Detail:** resleting, slot kartu, tali pergelangan.

- **Perkiraan harga:** Rp40.000 sampai Rp150.000.

### 6.4 Tempat Laptop Rajut

- **Model:** sleeve laptop, tas jinjing laptop dengan handle.

- **Ukuran:** 13 inci, 14 inci, 15,6 inci (sediakan tabel ukuran dalam cm).

- **Bahan:** rajutan tebal dengan lapisan busa tipis dan kain dalam untuk perlindungan.

- **Detail:** resleting atau penutup kancing, saku kecil untuk charger atau mouse.

- **Perkiraan harga:** Rp120.000 sampai Rp300.000.

### 6.5 Data yang Disiapkan untuk Setiap Produk

Nama, kode produk (SKU), kategori, harga, varian, stok per varian, berat (untuk ongkir), deskripsi, bahan, ukuran dalam cm, panduan perawatan, foto dengan teks alternatif, status (ready atau pre-order), waktu pengerjaan, dan tanggal pembaruan. Catat juga apakah harga sudah termasuk pajak/biaya lain yang berlaku.

## 7. Fitur Website

**Fitur utama (wajib)**

- Katalog produk dengan filter dan pencarian

- Keranjang dan checkout sebagai tamu

- Tombol pesan lewat WhatsApp

- Formulir pesan custom dengan unggah gambar

- Perhitungan ongkir atau mekanisme penetapan ongkir yang transparan dan dapat dioperasikan

- Tampilan responsif untuk ponsel (utama), tablet, dan desktop

- Panel admin untuk kelola produk, stok, pesanan, dan konten
- Status pembayaran dan pesanan yang dapat dilacak admin
- Halaman kebijakan privasi, syarat dan ketentuan, pengiriman, pembatalan, dan retur
- Email konfirmasi pesanan/pembayaran atau jalur notifikasi alternatif yang diuji

**Fitur pendukung**

- Akun pelanggan dan riwayat pesanan

- Daftar keinginan (wishlist)

- Ulasan dan rating dengan foto

- Kode voucher dan diskon

- Notifikasi status pesanan lewat email atau WhatsApp

- Berlangganan newsletter

- Pelacakan resi

**Pengembangan lanjutan**

- Preview warna interaktif pada produk

- Paket hadiah (gift set)

- Program loyalitas atau poin

- Penjualan grosir atau suvenir

- Pilihan bahasa Indonesia dan Inggris

**Batas MVP:** luncurkan katalog, detail produk, keranjang/checkout, satu metode pembayaran terintegrasi, alur pengiriman yang dapat dijalankan, formulir custom, dan pengelolaan pesanan. Wishlist, akun pelanggan, ulasan foto, blog, poin, dan integrasi sosial dapat ditunda sampai operasi dasar stabil.

## 8. Alur Pengguna

**Alur pembelian produk ready stock**

Beranda → Koleksi → Detail Produk → Pilih varian → Keranjang → Checkout → Pilih pengiriman → Pembayaran → Konfirmasi → Pesanan diproses → Resi/pengiriman → Pesanan selesai

**Alur pesanan custom**

Halaman Pesan Custom → Isi formulir → Admin meninjau dan menghubungi pelanggan → Penawaran tertulis (spesifikasi, harga, tenggat, revisi, DP, pembatalan) → Persetujuan dan DP → Pengerjaan serta pembaruan → Pelunasan → Pengiriman

**Status pesanan minimum:** menunggu pembayaran, dibayar, diproses, dikirim, selesai, dibatalkan, dan pengembalian dana (jika didukung). Tetapkan aturan kapan stok dikurangi atau ditahan, batas waktu pembayaran, serta tindakan admin untuk pembayaran kedaluwarsa, gagal, duplikat, dan refund. Perubahan status harus tercatat agar mudah ditelusuri.

## 9. Rekomendasi Teknologi

| **Kebutuhan** | **Arah awal** | **Catatan sebelum dipilih** |
|---|---|---|
| Platform | WordPress yang sudah ada | Gunakan WooCommerce hanya setelah uji kompatibilitas versi WordPress, PHP, database, tema, dan plugin. |
| Basis data | SQLite saat ini; evaluasi MySQL/MariaDB | Pastikan plugin toko, pembayaran, pencadangan, dan hosting didukung. Migrasi database harus diuji dan dicadangkan terlebih dahulu. |
| Pembayaran | Pilih satu gateway yang resmi dan sesuai akun usaha | Bandingkan biaya, metode, dukungan WooCommerce, proses refund, dan verifikasi webhook. Jangan aktifkan mode live sebelum transaksi uji berhasil. |
| Pengiriman | Pilih plugin/API yang masih didukung dan sesuai area layanan | Konfirmasi cakupan, tarif, berat minimum, label/resi, biaya, dan prosedur jika API gagal. Sediakan prosedur manual sementara. |
| Hosting | Hosting WordPress dengan HTTPS dan backup | Pastikan dukungan versi PHP/database, kapasitas, email transaksional, pembaruan, serta pemulihan backup. |

Hindari membangun ulang dengan Next.js/Laravel kecuali ada kebutuhan yang jelas dan rencana migrasi. Nama provider pada blueprint adalah contoh untuk dievaluasi, bukan klaim integrasi telah tersedia.

## 10. SEO dan Kinerja

- Judul dan deskripsi unik untuk setiap halaman, memakai kata kunci seperti "tas rajut handmade", "amigurumi custom", "dompet rajut", "sleeve laptop rajut".

- Nama berkas foto dan teks alternatif yang deskriptif.

- Foto dikompresi (format WebP) agar halaman cepat dimuat.

- Data terstruktur produk agar tampil menarik di Google.

- Sertifikat HTTPS, sitemap XML, dan Google Search Console.

- URL kanonis, halaman 404 yang benar, dan pengalihan URL saat perubahan slug.
- Optimalkan gambar (ukuran responsif, kompresi, format modern bila didukung) dan gunakan lazy loading untuk gambar di bawah lipatan.
- Ukur kinerja halaman pada ponsel; sasaran awal Core Web Vitals: LCP ≤ 2,5 detik, INP ≤ 200 ms, CLS ≤ 0,1 pada persentil ke-75 jika data lapangan tersedia.
- Tautkan Instagram, TikTok, dan Shopee secara manual; integrasi otomatis hanya bila diperlukan dan tersedia secara resmi.

## 11. Keamanan, Privasi, dan Operasional

- Terapkan HTTPS, kata sandi admin unik dan kuat, autentikasi multifaktor jika tersedia, prinsip hak akses minimum, serta pembaruan WordPress/tema/plugin secara rutin.
- Pasang tema/plugin hanya dari sumber tepercaya; hapus yang tidak digunakan. Simpan rahasia integrasi di konfigurasi aman, bukan di halaman publik atau repositori.
- Validasi data di server, lindungi formulir dari spam, batasi unggahan (jenis, ukuran, dan akses), dan jangan menyimpan data pembayaran sensitif.
- Kumpulkan data pelanggan seminimal mungkin. Jelaskan tujuan penggunaan, masa simpan, cara menghubungi pengelola, dan proses permintaan akses/penghapusan sesuai ketentuan privasi yang berlaku di Indonesia.
- Batasi akses admin, catat tindakan penting (misalnya perubahan status pesanan), dan jangan menaruh alamat/kontak pelanggan di log publik.
- Jadwalkan backup database dan berkas ke lokasi terpisah; uji pemulihan backup secara berkala. Siapkan kontak teknis dan prosedur saat situs, pembayaran, atau integrasi pengiriman bermasalah.
- Gunakan data sandbox untuk pengujian gateway dan pastikan alur refund/pembatalan dipahami. Jika penyedia mensyaratkan transaksi live untuk verifikasi, lakukan hanya dengan persetujuan pemilik dan prosedur refund yang jelas.

## 12. Konten yang Perlu Disiapkan

- Logo dan favicon

- Foto produk (latar bersih dan foto gaya hidup)

- Video pendek proses merajut

- Teks deskripsi produk dan Cerita Kami

- Tabel ukuran dan panduan perawatan
- Informasi identitas usaha, alamat pengembalian/korespondensi yang layak, jam layanan, dan kanal bantuan
- Kebijakan ketersediaan stok/pre-order, estimasi pengerjaan, pengiriman, pembatalan, retur/refund, dan komplain
- Naskah notifikasi pesanan dan pembayaran; alamat email serta nomor WhatsApp resmi
- Kebijakan pengembalian, privasi, dan syarat ketentuan
- Artikel blog awal dan testimoni hanya jika konten siap dan autentik; keduanya bukan syarat peluncuran MVP

## 13. Jadwal Pengerjaan (Usulan 6 Minggu)

| **Minggu** | **Tahap**                        | **Hasil**                                            |
|------------|----------------------------------|------------------------------------------------------|
| 1          | Perencanaan dan identitas visual | Logo, palet warna, daftar produk final               |
| 2          | Desain (wireframe dan tampilan)  | Desain beranda, katalog, detail produk, checkout     |
| 3          | Pembuatan halaman dan katalog    | Halaman utama dan produk terisi                      |
| 4          | Fitur toko                       | Keranjang, gateway pembayaran, pengiriman, form custom |
| 5          | Pengujian                        | Uji perangkat, aksesibilitas dasar, keamanan konfigurasi, pembayaran sandbox, pemulihan backup |
| 6          | Peluncuran terbatas              | Transaksi terkontrol, pantau pesanan, perbaiki kendala sebelum promosi penuh |

Jadwal ini perkiraan dan bergantung pada kesiapan konten, akun gateway, integrasi, dan pengujian. Jangan memaksakan tanggal peluncuran jika pembayaran, pemulihan backup, atau kebijakan toko belum siap.

## 14. Daftar Periksa Sebelum Peluncuran

- [ ] Semua halaman tampil baik di ponsel
- [ ] Foto, harga, varian, stok, berat, dan estimasi produk sudah diverifikasi
- [ ] Uji tambah/ubah/hapus keranjang, checkout tamu, validasi alamat, dan pesanan bersamaan
- [ ] Uji pembayaran sandbox: berhasil, gagal, kedaluwarsa, callback duplikat, dan refund sesuai dukungan gateway
- [ ] Status pesanan dan pengurangan/penahanan stok konsisten setelah callback pembayaran
- [ ] Ongkir dan layanan kurir sesuai; prosedur saat integrasi gagal tersedia
- [ ] Tombol WhatsApp mengarah ke nomor yang benar
- [ ] Formulir custom terkirim, tervalidasi, dan diterima admin; unggahan dibatasi
- [ ] Email/notifikasi diuji, termasuk alamat salah atau pengiriman gagal
- [ ] HTTPS aktif; akun admin dan plugin diperiksa; tidak ada kredensial uji di situs live
- [ ] Backup dibuat dan proses pemulihannya pernah diuji
- [ ] Kontras, keyboard, fokus, label form, dan teks alternatif dasar diperiksa
- [ ] Judul dan deskripsi SEO terisi
- [ ] Kebijakan privasi, syarat dan ketentuan, pengiriman, pembatalan/retur, dan FAQ sudah tayang
- [ ] Kontak bantuan dan prosedur admin untuk pesanan baru sudah jelas
- [ ] Pemilik menyetujui biaya, aturan pembayaran, cakupan pengiriman, dan konten yang dipublikasikan

## 15. Langkah Selanjutnya dan Keputusan yang Masih Dibutuhkan

1. Pastikan kebutuhan toko dan kompatibilitas WooCommerce dengan konfigurasi WordPress/SQLite yang ada. Jika tidak kompatibel, pilih migrasi database yang teruji sebelum memasang fitur toko.
2. Tetapkan produk awal, harga final, stok, waktu pengerjaan, berat/ukuran paket, dan kapasitas pesanan custom per minggu.
3. Pilih gateway pembayaran, layanan pengiriman, kanal notifikasi, serta akun dan biaya terkait setelah memeriksa ketersediaan untuk usaha.
4. Setujui kebijakan pembayaran, DP custom, pembatalan, retur/refund, privasi, dan waktu respons layanan.
5. Siapkan konten, foto asli, data kontak resmi, akun admin, dan lingkungan uji.
6. Buat wireframe alur MVP, implementasikan, uji checklist pada bagian 14, lalu lakukan peluncuran terbatas sebelum promosi.
