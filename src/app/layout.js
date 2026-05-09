// Root layout is intentionally minimal. The real <html>/<body> live in
// app/[locale]/layout.js so locale-aware lang attributes can be set there.
export default function RootLayout({ children }) {
  return children;
}
