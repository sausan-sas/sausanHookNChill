import Image from "next/image";
import SiteHeader from "./components/site-header";
import SiteFooter from "./components/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader currentPage="home" />
      <main>
        <section className="hero" id="beranda">
          <div className="hero-content">
            <span className="eyebrow">âœ¦ HANDMADE CROCHET COLLECTION âœ¦</span>
            <h1>
              Dibuat dengan
              <br />
              <span>Sepenuh Hati.</span>
            </h1>
            <p>
              Setiap rajutan memiliki cerita. Temukan karya handmade yang dibuat
              dengan ketelitian, kreativitas, dan sentuhan personal.
            </p>
            <a href="/koleksi" className="primary-button">
              Jelajahi Koleksi <span aria-hidden="true">â†’</span>
            </a>
            <div className="hero-note">Handmade Â· Unique Â· Special</div>
          </div>
          <div className="hero-image">
            <Image
              src="/images/tas-selempang.jpeg"
              alt="Tas selempang rajut Hooknchill"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="image-caption">
              <span>Made by hand</span>
              <strong>Made with care.</strong>
            </div>
          </div>
        </section>

        <section className="home-links" aria-label="Jelajahi Hooknchill">
          <a className="home-link" href="/koleksi">
            <span className="section-label">TEMUKAN KARYA FAVORITMU</span>
            <strong>Lihat koleksi rajutan</strong>
            <span aria-hidden="true">â†—</span>
          </a>
          <a className="home-link" href="/tentang-kami">
            <span className="section-label">CERITA DI BALIK BENANG</span>
            <strong>Kenali Hooknchill</strong>
            <span aria-hidden="true">â†—</span>
          </a>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
