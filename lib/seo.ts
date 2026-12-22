import type { Metadata } from "next";
import type { Locale } from "./i18n";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ali-syava.vercel.app"
).replace(/\/$/, "");

export function absoluteUrl(path: string) {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function languageAlternates(path: string) {
  return {
    en: `/en${path}`,
    id: `/id${path}`,
    "x-default": `/en${path}`,
  };
}

export function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const url = `/${locale}${path}`;
  const fullTitle = `${title} | Ali Syava Ramadhan`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates(path),
    },
    openGraph: {
      type: "website",
      url,
      title: fullTitle,
      description,
      siteName: "Ali Syava Ramadhan",
      locale: locale === "en" ? "en_US" : "id_ID",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
