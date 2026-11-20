import Link from "next/link";
import { sans, editorial } from "@/lib/fonts";
import { themeBootstrap } from "@/lib/theme";
import "./globals.css";
export const metadata = {
  title: "Page not found — Dang Hoang Huy",
  robots: { index: false, follow: false },
};
export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${editorial.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body>
        <main className="container not-found">
          <span className="not-found-code">404</span>
          <h1>This page isn&apos;t here.</h1>
          <p>Return to the portfolio to explore the work.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/en">
              Home · English
            </Link>
            <Link className="button button-secondary" href="/vi" lang="vi">
              Trang chủ · Tiếng Việt
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
