export const initialProducts = [
  {
    id: 1,
    name: "Tas Selempang Rajut",
    image: "/images/tas-selempang.jpeg",
    category: "Tas Rajut",
    price: "",
    stock: 0,
  },
  {
    id: 2,
    name: "Amigurumi",
    image: "/images/amigurumi.jpeg",
    category: "Boneka Rajut",
    price: "",
    stock: 0,
  },
  {
    id: 3,
    name: "Dompet Rajut",
    image: "/images/dompet.jpeg",
    category: "Aksesori",
    price: "",
    stock: 0,
  },
  {
    id: 4,
    name: "Tas Laptop Rajut",
    image: "/images/tas-laptop.jpeg",
    category: "Tas Rajut",
    price: "",
    stock: 0,
  },
];

const storageKey = "hooknchill_products";

function isValidProduct(product) {
  return (
    product !== null &&
    typeof product === "object" &&
    !Array.isArray(product) &&
    ["string", "number"].includes(typeof product.id) &&
    typeof product.name === "string" &&
    typeof product.image === "string" &&
    (product.category === undefined || typeof product.category === "string") &&
    (product.price === undefined || ["string", "number"].includes(typeof product.price)) &&
    (product.stock === undefined || ["string", "number"].includes(typeof product.stock))
  );
}

function normalizeProduct(product) {
  const defaults = initialProducts.find((initialProduct) => initialProduct.id === product.id) || {};

  return {
    ...defaults,
    ...product,
    category: product.category || defaults.category || "Rajutan",
    image: product.image || defaults.image || "/images/tas-selempang.jpeg",
    price: product.price ?? defaults.price ?? "",
    stock: product.stock ?? defaults.stock ?? 0,
  };
}

export function readStoredProducts() {
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored === null) {
      return { products: initialProducts, invalid: false };
    }

    const products = JSON.parse(stored);
    if (Array.isArray(products) && products.every(isValidProduct)) {
      return { products: products.map(normalizeProduct), invalid: false };
    }
  } catch {
    // Fall back to the initial catalog when browser storage is unavailable or invalid.
  }

  return { products: initialProducts, invalid: true };
}

