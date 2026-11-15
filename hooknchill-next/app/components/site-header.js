const navigation = [
  { href: "/", label: "Beranda", id: "home" },
  { href: "/koleksi", label: "Koleksi", id: "collection" },
  { href: "/tentang-kami", label: "Tentang Kami", id: "about" },
];

export default function SiteHeader({ currentPage }) {
  return (
    <header className="navbar">
      <a href="/" className="brand" aria-label="Hooknchill, beranda">
        Hook<span>&</span>Chill
        <small>HANDMADE WITH LOVE</small>
      </a>
      <nav aria-label="Navigasi utama">
        {navigation.map((item) => (
          <a
            href={item.href}
            key={item.id}
            aria-current={currentPage === item.id ? "page" : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <a href="/koleksi" className="nav-button">
        Lihat Koleksi
      </a>
    </header>
  );
}