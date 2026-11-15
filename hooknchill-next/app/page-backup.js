
const products = [
  {
    name: "Tas Selempang Rajut",
    image: "/images/tas-selempang.jpeg",
    category: "Tas Rajut",
  },
  {
    name: "Amigurumi",
    image: "/images/amigurumi.jpeg",
    category: "Boneka Rajut",
  },
  {
    name: "Dompet Rajut",
    image: "/images/dompet.jpeg",
    category: "Aksesori",
  },
  {
    name: "Tas Laptop Rajut",
    image: "/images/tas-laptop.jpeg",
    category: "Tas Rajut",
  },
];

export default function Home() {
  return (
    <main>
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#" className="brand">
          Hook<span>&</span>Chill
          <small>HANDMADE WITH LOVE</small>
        </a>

        <nav>
          <a href="#beranda">Beranda</a>
          <a href="#koleksi">Koleksi</a>
          <a href="#tentang">Tentang Kami</a>
        </nav>

        <a href="#koleksi" className="nav-button">
          Lihat Koleksi
        </a>
      </header>

      {/* HERO */}
      <section className="hero" id="beranda">
        <div className="hero-content">
          <span className="eyebrow">
            ✦ HANDMADE CROCHET COLLECTION ✦
          </span>

          <h1>
            Dibuat dengan
            <br />
            <span>Sepenuh Hati.</span>
          </h1>

          <p>
            Setiap rajutan memiliki cerita.
            Temukan koleksi handmade yang dibuat
            dengan ketelitian, kreativitas, dan sentuhan personal.
          </p>

          <a href="#koleksi" className="primary-button">
            Jelajahi Koleksi <span>→</span>
          </a>

          <div className="hero-note">
            Handmade · Unique · Special
          </div>
        </div>

        <div className="hero-image">
          <img
            src="/images/tas-selempang.jpeg"
            alt="Koleksi tas selempang rajut HookNChill"
          />
          <div className="image-caption">
            <span>Made by hand</span>
            <strong>Made with care.</strong>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="intro" id="tentang">
        <span className="section-label">WELCOME TO HOOKNCHILL</span>
        <h2>
          Bukan sekadar rajutan,
          <br />
          tetapi karya penuh makna.
        </h2>
        <p>
          HookNChill menghadirkan kerajinan rajut handmade
          yang mengutamakan kreativitas dan ketelitian
          dalam setiap detailnya.
        </p>
      </section>

      {/* COLLECTION */}
      <section className="collection" id="koleksi">
        <div className="collection-heading">
          <div>
            <span className="section-label">OUR COLLECTION</span>
            <h2>Koleksi Pilihan</h2>
            <p>Temukan karya rajut dari HookNChill.</p>
          </div>

          <span className="collection-count">
            04 PRODUCTS
          </span>
        </div>

        <div className="product-grid">
          {products.map((product, index) => (
            <article className="product-card" key={product.name}>
              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.name}
                />
                <span className="product-number">
                  0{index + 1}
                </span>
              </div>

              <div className="product-info">
                <span>{product.category}</span>
                <h3>{product.name}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-brand">
          Hook<span>&</span>Chill
          <p>Handmade with love, made to be yours.</p>
        </div>

        <div className="footer-bottom">
          <span>© 2026 HookNChill.</span>
          <span>Crafted with care.</span>
        </div>
      </footer>
    </main>
  );
}
