import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ledger Web",
  description: "Web UI for the Rust Ledger (TUI port)",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <div className="mx-auto max-w-6xl px-4 py-6 space-y-6">
          <header className="flex items-center justify-between">
            <Link href="/" className="text-xl font-semibold">Ledger<span className="opacity-70">Web</span></Link>
            <nav className="flex gap-4 text-sm text-[color:var(--muted)]">
              <Link href="/chain" className="hover:text-white">Chain</Link>
              <Link href="/mempool" className="hover:text-white">Mempool</Link>
              <Link href="/mine" className="hover:text-white">Mine</Link>
            </nav>
          </header>
          <main>{children}</main>
          <footer className="text-xs text-[color:var(--muted)]">
            Backend: <code>process.env.BACKEND_URL</code>
          </footer>
        </div>
      </body>
    </html>
  );
}
