import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";
import ProductGrid from "../components/product-grid";

export const metadata = {
  title: "Koleksi | Hooknchill",
  description: "Jelajahi koleksi karya rajut handmade Hooknchill.",
};

export default function CollectionPage() {
  return (
    <>
      <SiteHeader currentPage="collection" />
      <main className="collection collection-page">
        <header className="collection-heading">
          <div>
            <span className="section-label">OUR COLLECTION</span>
            <h1>Koleksi Pilihan</h1>
            <p>Temukan karya rajut dari Hooknchill.</p>
          </div>
          <span className="collection-count">HANDMADE WITH CARE</span>
        </header>
        <ProductGrid />
      </main>
      <SiteFooter />
    </>
  );
}