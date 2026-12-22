import type { Metadata } from "next";
import localFont from "next/font/local";
import { headers } from "next/headers";
import NotFoundView from "@/components/NotFoundView";
import type { Locale } from "@/lib/i18n";
import "./globals.css";

const mona = localFont({
  src: "./fonts/mona-sans.woff2",
  variable: "--font-mona",
  weight: "200 900",
  style: "normal",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

export const metadata: Metadata = {
  title: "404 · Ali Syava Ramadhan",
};

export default async function GlobalNotFound() {
  const requestHeaders = await headers();
  const pathname = requestHeaders.get("x-pathname") ?? "/en";
  const locale: Locale = pathname.startsWith("/id") ? "id" : "en";

  return (
    <html lang={locale} className={`${mona.variable} overflow-x-clip`}>
      <body className="overflow-x-clip">
        <NotFoundView locale={locale} />
      </body>
    </html>
  );
}
