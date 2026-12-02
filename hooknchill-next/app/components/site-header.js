import Link from "next/link";

const navigation = [
  { href: "/", label: "Beranda", id: "home" },
  { href: "/koleksi", label: "Koleksi", id: "collection" },
  { href: "/tentang-kami", label: "Tentang Kami", id: "about" },
];

export default function SiteHeader({ currentPage }) {
  return (
    <header className="navbar">
      <Link href="/" className="brand" aria-label="Hooknchill, beranda">
        Hook<span>&</span>Chill
        <small>HANDMADE WITH LOVE</small>
      </Link>
      <nav aria-label="Navigasi utama">
        {navigation.map((item) => (
          <Link
            href={item.href}
            key={item.id}
            aria-current={currentPage === item.id ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <Link href="/koleksi" className="nav-button">
        Lihat Koleksi
      </Link>
    </header>
  );
}
