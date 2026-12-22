"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ui, type Locale } from "@/lib/i18n";

export default function LocaleSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname() ?? `/${locale}`;
  const other: Locale = locale === "en" ? "id" : "en";
  const swapped = pathname.replace(/^\/(en|id)(?=\/|$)/, `/${other}`);
  const href = swapped === pathname ? `/${other}` : swapped;

  return (
    <Link
      className="locale"
      href={href}
      hrefLang={other}
      lang={other}
      title={ui[locale].switchTo}
      aria-label={ui[locale].switchTo}
    >
      {ui[locale].switchShort}
    </Link>
  );
}
