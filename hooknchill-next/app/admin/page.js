"use client";

import { useEffect, useState } from "react";
import "./admin.css";
import {
  initialProducts,
  readProducts,
  saveProducts,
} from "../product-storage";

const KATEGORI = ["Tas Rajut", "Boneka Rajut", "Aksesori"];

const GAMBAR = [
  { path: "/images/tas-selempang.jpeg", label: "Tas selempang" },
  { path: "/images/amigurumi.jpeg", label: "Amigurumi" },
  { path: "/images/dompet.jpeg", label: "Dompet" },
  { path: "/images/tas-laptop.jpeg", label: "Tas laptop" },
];

const formKosong = {
  name: "",
  category: KATEGORI[0],
  price: "",
  image: GAMBAR[0].path,
  stock: 0,
  inStock: true,
};

// Validasi input. Mengembalikan daftar pesan error (kosong = valid)
function validasi(form) {
  const errors = [];

  if (form.name.trim().length < 3) {
    errors.push("Nama produk minimal 3 karakter.");
  }
  if (!KATEGORI.includes(form.category)) {
    errors.push("Pilih kategori yang tersedia.");
  }
  if (form.price !== "") {
    const harga = Number(form.price);
    if (!Number.isInteger(harga) || harga < 0) {
      errors.push("Harga harus bilangan bulat 0 atau lebih.");
    }
  }
  const stok = Number(form.stock);
  if (!Number.isInteger(stok) || stok < 0) {
    errors.push("Stok harus bilangan bulat 0 atau lebih.");
  }
  if (!form.image) {
    errors.push("Pilih gambar produk.");
  }

  return errors;
}

export default function AdminPage() {
  const [products, setProducts] = useState(initialProducts);
  const [form, setForm] = useState(formKosong);
  const [editId, setEditId] = useState(null);
  const [errors, setErrors] = useState([]);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setProducts(readProducts().products);
  }, []);

  function simpanSemua(daftarBaru) {
    setProducts(daftarBaru);
    saveProducts(daftarBaru);
  }

  function ubahField(nama, nilai) {
    setForm((sekarang) => ({ ...sekarang, [nama]: nilai }));
  }

  function handleSave(event) {
    event.preventDefault();
    setNotice("");

    const pesan = validasi(form);
    setErrors(pesan);
    if (pesan.length > 0) return;

    const data = {
      name: form.name.trim(),
      category: form.category,
      price: form.price === "" ? "" : Number(form.price),
      image: form.image,
      stock: Number(form.stock),
      manageStock: Number(form.stock) > 0,
      inStock: form.inStock,
    };

    if (editId !== null) {
      // UPDATE
      simpanSemua(
        products.map((p) => (p.id === editId ? { ...p, ...data } : p))
      );
      setNotice("Produk berhasil diperbarui.");
    } else {
      // CREATE
      const idBaru = products.reduce((max, p) => Math.max(max, p.id), 0) + 1;
      simpanSemua([...products, { id: idBaru, ...data }]);
      setNotice("Produk berhasil ditambahkan.");
    }

    setForm(formKosong);
    setEditId(null);
  }

  function mulaiUbah(product) {
    setEditId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      stock: product.stock,
      inStock: product.inStock,
    });
    setErrors([]);
    setNotice("");
  }

  function batalUbah() {
    setEditId(null);
    setForm(formKosong);
    setErrors([]);
  }

  // DELETE
  function handleDelete(id) {
    if (!window.confirm("Hapus produk ini?")) return;
    simpanSemua(products.filter((p) => p.id !== id));
    setNotice("Produk berhasil dihapus.");
    if (editId === id) batalUbah();
  }

  function resetData() {
    if (!window.confirm("Kembalikan semua produk ke data awal?")) return;
    simpanSemua(initialProducts);
    setNotice("Produk dikembalikan ke data awal.");
    batalUbah();
  }

  return (
    <main className="admin-section admin-crud">
      <span className="section-label">HOOKNCHILL MANAGEMENT</span>
      <h1>Kelola Produk</h1>
      <p>
        Tambah, ubah, atau hapus produk. Data tersimpan di browser ini dan
        langsung tampil di halaman Koleksi.
      </p>

      <form className="checkout-form" onSubmit={handleSave}>
        <h2>{editId !== null ? "Ubah produk" : "Tambah produk"}</h2>

        <label>
          Nama produk
          <input
            type="text"
            value={form.name}
            onChange={(e) => ubahField("name", e.target.value)}
          />
        </label>

        <label>
          Kategori
          <select
            value={form.category}
            onChange={(e) => ubahField("category", e.target.value)}
          >
            {KATEGORI.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </label>

        <label>
          Harga (Rp)
          <input
            type="number"
            min="0"
            step="1000"
            value={form.price}
            onChange={(e) => ubahField("price", e.target.value)}
            placeholder="Masukkan harga (contoh: 50000)"
          />
        </label>

        <label>
          Gambar
          <select
            value={form.image}
            onChange={(e) => ubahField("image", e.target.value)}
          >
            {GAMBAR.map((g) => (
              <option key={g.path} value={g.path}>
                {g.label}
              </option>
            ))}
          </select>
        </label>

        <label>
          Stok
          <input
            type="number"
            min="0"
            value={form.stock}
            onChange={(e) => ubahField("stock", e.target.value)}
          />
        </label>

        <label className="admin-check">
          <input
            type="checkbox"
            checked={form.inStock}
            onChange={(e) => ubahField("inStock", e.target.checked)}
          />{" "}
          Produk tersedia
        </label>

        {errors.length > 0 && (
          <ul role="alert">
            {errors.map((pesan, i) => (
              <li key={i}>{pesan}</li>
            ))}
          </ul>
        )}

        {notice && (
          <p className="checkout-notice" role="status">
            {notice}
          </p>
        )}

        <button className="admin-primary-button" type="submit">
          {editId !== null ? "Simpan perubahan" : "Tambah produk"}
        </button>
        {editId !== null && (
          <button type="button" onClick={batalUbah}>
            Batal
          </button>
        )}
      </form>

      <h2 style={{ marginTop: "32px" }}>Daftar produk</h2>
      {products.length === 0 && (
        <p>Belum ada produk. Tambahkan lewat form di atas.</p>
      )}
      <ul className="admin-list">
        {products.map((product) => (
          <li key={product.id}>
            <strong>{product.name}</strong> · {product.category} ·{" "}
            {product.price === "" || product.price === undefined
              ? "harga belum diatur"
              : `Rp ${Number(product.price).toLocaleString("id-ID")}`}{" "}
            <button type="button" onClick={() => mulaiUbah(product)}>
              Ubah
            </button>{" "}
            <button type="button" onClick={() => handleDelete(product.id)}>
              Hapus
            </button>
          </li>
        ))}
      </ul>

      <p style={{ marginTop: "20px" }}>
        <button type="button" onClick={resetData}>
          Kembalikan ke data awal
        </button>
      </p>

      <p style={{ marginTop: "20px" }}>
        <a href="/koleksi">Lihat halaman Koleksi &rarr;</a>
      </p>
    </main>
  );
}