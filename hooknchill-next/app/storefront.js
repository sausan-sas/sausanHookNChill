export const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
export const hasWhatsAppContact = /^\d{8,15}$/.test(whatsappNumber);

export function getProductOrderUrl(product, phoneNumber) {
  const price = Number(product.price);
  const priceText = Number.isFinite(price) && price > 0
    ? `Harga yang tertera: Rp ${price.toLocaleString("id-ID")}`
    : "Mohon informasikan harga dan ketersediaan produk ini.";
  const message = [
    "Halo Hooknchill, saya ingin memesan produk:",
    `Nama produk: ${product.name}`,
    priceText,
    "Jumlah: 1",
  ].join("\n");

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}