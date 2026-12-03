
export const initialProducts = [
  {
    id: 1,
    name: "Tas Selempang Rajut",
    image: "/images/tas-selempang.jpeg",
    category: "Tas Rajut",
    price: "",
    stock: 0,
    manageStock: false,
    inStock: true,
  },
  {
    id: 2,
    name: "Amigurumi",
    image: "/images/amigurumi.jpeg",
    category: "Boneka Rajut",
    price: "",
    stock: 0,
    manageStock: false,
    inStock: true,
  },
  {
    id: 3,
    name: "Dompet Rajut",
    image: "/images/dompet.jpeg",
    category: "Aksesori",
    price: "",
    stock: 0,
    manageStock: false,
    inStock: true,
  },
  {
    id: 4,
    name: "Tas Laptop Rajut",
    image: "/images/tas-laptop.jpeg",
    category: "Tas Rajut",
    price: "",
    stock: 0,
    manageStock: false,
    inStock: true,
  },
];

const STORAGE_KEY = "hooknchill-products";

export function readProducts() {
  if (typeof window === "undefined") {
    return { products: initialProducts, status: "ready" };
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return {
      products: saved ? JSON.parse(saved) : initialProducts,
      status: "ready",
    };
  } catch {
    return { products: initialProducts, status: "error" };
  }
}

export function saveProducts(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  window.dispatchEvent(new Event("products-updated"));
}
