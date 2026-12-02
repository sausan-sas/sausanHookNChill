import Image from "next/image";
import { readProducts } from "../product-storage";
import { getProductOrderUrl, hasWhatsAppContact, whatsappNumber } from "../storefront";

export default function ProductGrid() {
  const { products } = readProducts();

  return (
    <>
      {products.length > 0 ? (
        <div className="product-grid">
          {products.map((product, index) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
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
                    : hasWhatsAppContact
                      ? "Tanyakan harga via WhatsApp"
                      : "Harga belum dicantumkan"}
                </p>
              </div>
              {product.inStock && hasWhatsAppContact ? (
                <a
                  className="product-order-button"
                  href={getProductOrderUrl(product, whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Pesan ${product.name} melalui WhatsApp`}
                >
                  Pesan via WhatsApp <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <span className="product-order-button product-order-disabled" role="status">
                  {!product.inStock
                    ? "Stok habis"
                    : "Kontak belum dikonfigurasi"}
                </span>
              )}
            </article>
          ))}
        </div>
      ) : (
        <p className="empty-catalog">Koleksi sedang disiapkan.</p>
      )}
    </>
  );
}

