import { ui, type Locale } from "@/lib/i18n";
import type { Site } from "@/lib/schema";
import SmartLink from "./SmartLink";

export default function Hero({
  locale,
  site,
}: {
  locale: Locale;
  site: Site;
}) {
  const t = ui[locale];
  const secondaryDownloads = /\.pdf($|\?)/i.test(site.hero.secondaryHref);

  return (
    <section
      className="hero"
      id="top"
      data-chapter="hero"
      aria-labelledby="hero-title"
    >
      <div className="container hero__inner">
        <div className="hero__copy">
          <h1 id="hero-title" className="hero__title">
            {site.hero.headline}
          </h1>
          <p className="hero__sentence">{site.hero.sentence}</p>
          <div className="hero__actions">
            <SmartLink
              className="btn btn--primary"
              href={site.hero.primaryHref}
            >
              {site.hero.primaryLabel}
            </SmartLink>
            <SmartLink
              className="btn btn--secondary"
              href={site.hero.secondaryHref}
              download={secondaryDownloads || undefined}
            >
              {site.hero.secondaryLabel}
            </SmartLink>
          </div>
        </div>

        <dl className="hero__facts" aria-label={t.factsLabel}>
          {site.hero.facts.map((fact) => (
            <div className="hero__fact" key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
