import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import BackToTop from "@/components/BackToTop";
import Nav from "@/components/Nav";
import { getSite } from "@/lib/content";
import { isLocale, locales, ui, type Locale } from "@/lib/i18n";
import { siteUrl } from "@/lib/seo";
import "../globals.css";

const mona = localFont({
  src: "../fonts/mona-sans.woff2",
  variable: "--font-mona",
  weight: "200 900",
  style: "normal",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  authors: [{ name: "Ali Syava Ramadhan" }],
  creator: "Ali Syava Ramadhan",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const site = getSite(locale);
  const t = ui[locale];

  return (
    <html lang={locale} className={`${mona.variable} overflow-x-clip`}>
      <body className="overflow-x-clip">
        <a className="skip" href="#main">
          {t.skip}
        </a>
        <Nav locale={locale} site={site} />
        {children}
        <BackToTop label={t.backToTop} />
      </body>
    </html>
  );
}
