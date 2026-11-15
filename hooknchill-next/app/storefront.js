export const whatsappNumber = "628123456789";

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