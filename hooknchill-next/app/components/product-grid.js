

"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { initialProducts, readProducts } from "../product-storage";
import { whatsappNumber } from "../storefront";

export default function ProductGrid() {
 const [products, setProducts] = useState(initialProducts);

useEffect(() => {
  setProducts(readProducts().products);

  const updateProducts = () => {
    setProducts(readProducts().products);
  };

  window.addEventListener("products-updated", updateProducts);
  window.addEventListener("storage", updateProducts);

  return () => {
    window.removeEventListener("products-updated", updateProducts);
    window.removeEventListener("storage", updateProducts);
  };
}, []);
  const [cart, setCart] = useState([]);
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
  });
  const [notice, setNotice] = useState("");

  const hasUnpricedItems = cart.some((item) => {
    const product = products.find((p) => p.id === item.id);
    return !product || product.price === "" || Number(product.price) <= 0;
  });

  const total = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const product = products.find((p) => p.id === item.id);
        return sum + (Number(product?.price) || 0) * item.quantity;
      }, 0),
    [cart, products]
  );

  function addToCart(product) {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { id: product.id, quantity: 1 }];
    });

    setNotice(`${product.name} berhasil ditambahkan.`);
  }

  function changeQuantity(id, amount) {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function checkout(event) {
    event.preventDefault();

    if (!cart.length) {
      setNotice("Silakan pilih produk terlebih dahulu.");
      return;
    }

    if (!whatsappNumber) {
      setNotice(
        "Pesanan belum dikirim. Nomor WhatsApp toko perlu diatur terlebih dahulu."
      );
      return;
    }

    const orderLines = cart.map((item) => {
      const product = products.find((p) => p.id === item.id);
      const price = Number(product?.price) || 0;

      return `${product.name} x ${item.quantity} — ${
        price > 0
          ? `Rp ${(price * item.quantity).toLocaleString("id-ID")}`
          : "Harga dikonfirmasi oleh penjual"
      }`;
    });

    const message = [
      "Halo HookNChill, saya ingin memesan:",
      "",
      ...orderLines,
      "",
      hasUnpricedItems
        ? "Total dan harga akan dikonfirmasi oleh penjual."
        : `Total: Rp ${total.toLocaleString("id-ID")}`,
      "",
      "DATA PEMBELI",
      `Nama: ${customer.name}`,
      `Nomor HP: ${customer.phone}`,
      `Alamat: ${customer.address}`,
      "",
      "Mohon informasi pembayaran dan rekening transfer.",
    ].join("\n");

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <>
      <div className="product-grid">
        {products.map((product, index) => (
          <article className="product-card" key={product.id}>
            <div className="product-image">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 600px) 100vw, 50vw"
              />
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
                  : "Harga dikonfirmasi melalui WhatsApp"}
              </p>
            </div>

            <button
              className="product-order-button cart-add-button"
              type="button"
              disabled={!product.inStock}
              onClick={() => addToCart(product)}
            >
              {product.inStock ? "Tambah ke Keranjang +" : "Stok Habis"}
            </button>
          </article>
        ))}
      </div>

      <section className="checkout-section" id="checkout">
        <span className="section-label">YOUR ORDER</span>
        <h2>Keranjang & Checkout</h2>

        {cart.length === 0 ? (
          <p className="checkout-empty">
            Keranjang masih kosong. Pilih produk untuk mulai memesan.
          </p>
        ) : (
          <div className="checkout-cart">
            {cart.map((item) => {
              const product = products.find((p) => p.id === item.id);

              return (
                <div className="checkout-item" key={item.id}>
                  <div>
                    <strong>{product.name}</strong>
                    <p>
                      {Number(product.price) > 0
                        ? `Rp ${Number(product.price).toLocaleString("id-ID")}`
                        : "Harga dikonfirmasi melalui WhatsApp"}
                    </p>
                  </div>

                  <div className="quantity-control">
                    <button
                      type="button"
                      onClick={() => changeQuantity(item.id, -1)}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => changeQuantity(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}

            <div className="checkout-total">
              <strong>
                {hasUnpricedItems ? "Total menunggu konfirmasi" : "Total"}
              </strong>
              <strong>
                {hasUnpricedItems
                  ? "Dikonfirmasi melalui WhatsApp"
                  : `Rp ${total.toLocaleString("id-ID")}`}
              </strong>
            </div>
          </div>
        )}

        <form className="checkout-form" onSubmit={checkout}>
          <h3>Data Pembeli</h3>

          <label>
            Nama lengkap
            <input
              required
              value={customer.name}
              onChange={(e) =>
                setCustomer({ ...customer, name: e.target.value })
              }
              placeholder="Nama penerima"
            />
          </label>

          <label>
            Nomor HP
            <input
              required
              type="tel"
              value={customer.phone}
              onChange={(e) =>
                setCustomer({ ...customer, phone: e.target.value })
              }
              placeholder="08xxxxxxxxxx"
            />
          </label>

          <label>
            Alamat lengkap
            <textarea
              required
              rows={3}
              value={customer.address}
              onChange={(e) =>
                setCustomer({ ...customer, address: e.target.value })
              }
              placeholder="Alamat pengiriman"
            />
          </label>

          <p className="checkout-payment">
            Pembayaran melalui transfer bank manual. Harga dan informasi
            rekening akan dikonfirmasi penjual melalui WhatsApp.
          </p>

          <button
            className="admin-primary-button checkout-submit"
            type="submit"
            disabled={cart.length === 0}
          >
            Lanjutkan Pemesanan via WhatsApp
          </button>

          {notice && (
            <p className="checkout-notice" role="status">
              {notice}
            </p>
          )}
        </form>
      </section>
    </>
  );
}
