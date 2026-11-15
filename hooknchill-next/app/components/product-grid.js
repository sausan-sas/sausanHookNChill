"use client";

import { useEffect, useState } from "react";
import { initialProducts, readStoredProducts } from "../product-storage";
import { getProductOrderUrl, whatsappNumber } from "../storefront";

export default function ProductGrid() {
  const [products, setProducts] = useState(initialProducts);
  const [storageWarning, setStorageWarning] = useState(false);

  useEffect(() => {
    const stored = readStoredProducts();
    setProducts(stored.products);
    setStorageWarning(stored.invalid);
  }, []);

  return (
    <>
      {storageWarning && (
        <p role="alert" className="storage-warning">
          Data katalog tersimpan tidak dapat dibaca. Katalog awal ditampilkan.
        </p>
      )}
      {products.length > 0 ? (
        <div className="product-grid">
          {products.map((product, index) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} loading="lazy" />
                <span className="product-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="product-info">
                <span>{product.category}</span>
                <h2>{product.name}</h2>
                <p className="product-price">
                  {Number(product.price) > 0
                    ? `Rp ${Number(product.price).toLocaleString("id-ID")}`
                    : "Harga ditanyakan via WhatsApp"}
                </p>
              </div>
              <a
                className="product-order-button"
                href={getProductOrderUrl(product, whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Pesan ${product.name} melalui WhatsApp`}
              >
                Pesan via WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      ) : (
        <p className="empty-catalog">Koleksi sedang disiapkan.</p>
      )}
    </>
  );
}