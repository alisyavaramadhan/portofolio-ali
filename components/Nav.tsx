import Link from "next/link";
import { ui, type Locale } from "@/lib/i18n";
import type { Site } from "@/lib/schema";
import LocaleSwitch from "./LocaleSwitch";

export default function Nav({
  locale,
  site,
}: {
  locale: Locale;
  site: Site;
}) {
  const t = ui[locale];

  return (
    <header className="nav">
      <div className="container nav__inner">
        <Link className="nav__name" href={`/${locale}`}>
          <span className="nav__name-full">{site.name}</span>
          <span className="nav__name-short">Ali Syava</span>
        </Link>
        <nav className="nav__links" aria-label={t.navLabel}>
          <Link className="nav__link" href={`/${locale}#work`}>
            {t.work}
          </Link>
          <Link
            className="nav__link nav__link--optional"
            href={`/${locale}#about`}
          >
            {t.about}
          </Link>
          <Link
            className="nav__link nav__link--optional"
            href={`/${locale}#contact`}
          >
            {t.contact}
          </Link>
          <a className="nav__link" href={`mailto:${site.email}`}>
            {t.email}
          </a>
          <LocaleSwitch locale={locale} />
        </nav>
      </div>
    </header>
  );
}
