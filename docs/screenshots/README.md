# HookNChill – Toko Kerajinan Rajut

🔗 **Live Demo:** https://sausanhooknchill.vercel.app
📦 **Repository:** https://github.com/sausan-sas/sausanHookNChill

Proyek UTS Pemrograman Website (individu) oleh **Sausan Aliyah Syarifah** (NIM 60225061), Informatika, UIN K.H. Abdurrahman Wahid Pekalongan.

## Deskripsi
HookNChill adalah website katalog untuk usaha kerajinan rajut handmade, seperti tas selempang, amigurumi, dompet, dan tas laptop. Pengunjung dapat melihat koleksi produk dan menghubungi penjual lewat WhatsApp. Pemilik usaha dapat mengelola daftar produk lewat halaman admin.

## Fitur
- **Beranda**, **Koleksi**, dan **Tentang Kami** dengan navigasi yang konsisten
- **Halaman Admin** (`/admin`) dengan CRUD produk:
  - Tambah produk (nama, kategori, harga, gambar, stok, ketersediaan)
  - Lihat daftar produk
  - Ubah data produk
  - Hapus produk
  - Kembalikan ke data awal
- **Validasi form**: nama minimal 3 karakter, harga dan stok harus bilangan bulat tidak negatif, kategori dan gambar harus dipilih
- Perubahan di admin langsung tampil di halaman Koleksi
- Tombol pesan lewat WhatsApp (aktif jika nomor diatur, lihat bagian Environment Variable)
- Tampilan responsif untuk HP dan desktop

## Teknologi
Next.js 16 (App Router), React 19, Tailwind CSS 4, dideploy di Vercel.

## Cara Menjalankan
Persyaratan: Node.js 20.9 atau lebih baru.

```bash
git clone https://github.com/sausan-sas/sausanHookNChill.git
cd sausanHookNChill/hooknchill-next
npm install
npm run dev
```

Buka http://localhost:3000. Perintah lain:

```bash
npm run lint    # cek gaya kode
npm run build   # build produksi
npm run start   # jalankan hasil build
```

## Environment Variable (opsional)
| Nama | Fungsi |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Nomor WhatsApp penjual untuk tombol pesan. Jika kosong, tombol tidak ditampilkan. |

Salin `.env.example` menjadi `.env.local` lalu isi nilainya. File `.env.local` tidak ikut di-commit.

## Deploy ke Vercel
Import repository di Vercel, lalu atur **Root Directory** ke `hooknchill-next`. Gunakan preset Next.js dan perintah build bawaan (`npm run build`).

## Screenshot
| Beranda | Koleksi |
|---|---|
| ![Beranda](docs/screenshots/beranda.png) | ![Koleksi](docs/screenshots/koleksi.png) |

| Tentang Kami | Pemesanan via WhatsApp |
|---|---|
| ![Tentang Kami](docs/screenshots/tentang-kami.png) | ![Pemesanan](docs/screenshots/pemesanan.png) |

| Admin |
|---|
| ![Admin](docs/screenshots/admin.png) |

## Struktur Folder
```
.
├── hooknchill-next/            # Aplikasi Next.js (yang dideploy)
│   ├── app/
│   │   ├── admin/              # Halaman kelola produk (CRUD)
│   │   ├── components/         # Header, footer, dan grid produk
│   │   ├── koleksi/            # Halaman Koleksi
│   │   ├── tentang-kami/       # Halaman Tentang Kami
│   │   ├── product-storage.js  # Data awal dan penyimpanan produk
│   │   └── storefront.js       # Helper tautan WhatsApp
│   └── public/images/          # Foto produk
├── wp-content/                 # Prototipe WordPress (tema dan plugin buatan sendiri)
├── docs/screenshots/           # Screenshot untuk README
├── BLUEPRINT.md                # Rancangan dan lingkup proyek
└── README.md
```

## Keterbatasan
- Data produk dari halaman admin disimpan di **localStorage browser**, bukan di database. Perubahan hanya terlihat di browser yang dipakai untuk mengubahnya, dan hilang jika data browser dibersihkan.
- Halaman `/admin` belum memakai login karena masih berupa prototipe.
- Fitur keranjang, checkout, pembayaran, dan pengiriman belum tersedia. Rencana lengkapnya ada di `BLUEPRINT.md`.

## Prototipe WordPress
Sebelum memakai Next.js, HookNChill dibuat sebagai tema WordPress. Hanya kode buatan sendiri yang disimpan di repository ini:
- `wp-content/themes/hooknchill/` – tema storefront
- `wp-content/plugins/hooknchill-operations/` – plugin tabel operasional

Inti WordPress tidak disertakan. Untuk mencobanya, pasang WordPress 6.4+ (PHP 8.0+), lalu salin kedua folder di atas ke `wp-content/` instalasimu. Versi yang dinilai dan dideploy adalah aplikasi Next.js di `hooknchill-next/`.