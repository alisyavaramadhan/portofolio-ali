import Link from "next/link";
import { ui, type Locale } from "@/lib/i18n";

export default function NotFoundView({ locale }: { locale: Locale }) {
  const t = ui[locale];

  return (
    <main id="main" className="page error">
      <div className="container error__inner">
        <h1>{t.notFoundTitle}</h1>
        <p className="error__body">{t.notFoundBody}</p>
        <Link className="btn btn--primary" href={`/${locale}`}>
          {t.notFoundAction}
        </Link>
      </div>
    </main>
  );
}
