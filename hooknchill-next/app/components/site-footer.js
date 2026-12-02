import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        Hook<span>&</span>Chill
        <p>Handmade with love, made to be yours.</p>
      </div>
      <nav className="footer-nav" aria-label="Navigasi footer">
        <Link href="/">Beranda</Link>
        <Link href="/koleksi">Koleksi</Link>
        <Link href="/tentang-kami">Tentang Kami</Link>
      </nav>
      <div className="footer-bottom">
        <span>© 2026 HookNChill.</span>
        <span>Crafted with care.</span>
      </div>
    </footer>
  );
}
