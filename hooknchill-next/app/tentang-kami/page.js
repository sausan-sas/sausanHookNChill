import Image from "next/image";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";

export const metadata = {
  title: "Tentang Kami | Hooknchill",
  description: "Cerita Hooknchill dan karya rajut handmade kami.",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader currentPage="about" />
      <main className="about-page">
        <section className="about-layout">
          <div className="about-copy">
            <span className="section-label">CERITA KAMI</span>
            <h1>Rajut santai, karya penuh cerita.</h1>
            <p>
              Hooknchill berawal dari kecintaan pada proses merajut yang tenang
              dan karya yang bisa menemani keseharian. Setiap produk dibuat
              satu per satu dengan perhatian pada detail.
            </p>
            <p>
              Kami percaya sebuah karya handmade terasa lebih personal. Karena
              itu, setiap simpul membawa waktu, ketelitian, dan cerita dari
              pembuatnya.
            </p>
            <a className="primary-button" href="/koleksi">
              Lihat Koleksi <span aria-hidden="true">â†’</span>
            </a>
          </div>
          <div className="about-photo">
            <Image
              src="/images/amigurumi.jpeg"
              alt="Detail karya rajut handmade Hooknchill"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <p>Dibuat satu per satu, dengan sepenuh hati.</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
