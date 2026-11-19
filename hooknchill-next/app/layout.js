
import "./globals.css";

export const metadata = {
  title: "HookNChill | Handmade Crochet",
  description:
    "Koleksi kerajinan rajut handmade dari HookNChill.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
