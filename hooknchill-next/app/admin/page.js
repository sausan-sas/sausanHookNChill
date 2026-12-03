
"use client";

import { useEffect, useState } from "react";
import { initialProducts, readProducts, saveProducts } from "../product-storage";

export default function AdminPage() {
  const [products, setProducts] = useState(initialProducts);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setProducts(readProducts().products);
  }, []);

  function updatePrice(id, price) {
    setProducts((current) =>
      current.map((product) =>
        product.id === id ? { ...product, price } : product
      )
    );
  }

  function handleSave(event) {
    event.preventDefault();

    const valid = products.every(
      (product) =>
        product.price === "" ||
        (Number.isFinite(Number(product.price)) && Number(product.price) >= 0)
    );

    if (!valid) {
      setNotice("Masukkan harga berupa angka yang benar.");
      return;
    }

    saveProducts(products);
    setNotice("Harga produk berhasil disimpan.");
  }

  return (
    <main className="admin-section">
      <span className="section-label">HOOKNCHILL MANAGEMENT</span>
      <h1>Pengaturan Harga Produk</h1>
      <p>Masukkan harga setiap produk, lalu tekan Simpan Harga.</p>

      <form className="checkout-form" onSubmit={handleSave}>
        {products.map((product) => (
          <label key={product.id}>
            {product.name}
            <input
              type="number"
              min="0"
              step="1000"
              value={product.price}
              onChange={(event) =>
                updatePrice(product.id, event.target.value)
              }
              placeholder="Masukkan harga (contoh: 50000)"
            />
          </label>
        ))}

        <button className="admin-primary-button" type="submit">
          Simpan Harga
        </button>

        {notice && (
          <p className="checkout-notice" role="status">
            {notice}
          </p>
        )}
      </form>

      <p style={{ marginTop: "20px" }}>
        <a href="/koleksi">Lihat halaman Koleksi →</a>
      </p>
    </main>
  );
}
