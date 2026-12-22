import { ui, type Locale } from "@/lib/i18n";
import type { Site } from "@/lib/schema";

export default function Footer({
  locale,
  site,
}: {
  locale: Locale;
  site: Site;
}) {
  const t = ui[locale];
  const cvDownloads = /\.pdf($|\?)/i.test(site.cv);

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__id">
          <p className="footer__name">{site.name}</p>
          <p className="footer__role">{site.role}</p>
        </div>
        <nav className="footer__links" aria-label={t.footerLabel}>
          <a href={`mailto:${site.email}`}>{t.email}</a>
          <a href={site.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={site.cv} download={cvDownloads || undefined}>
            {t.downloadCv}
          </a>
        </nav>
      </div>
      <div className="container footer__line">
        <p>{site.footer.line}</p>
      </div>
    </footer>
  );
}
