import Link from "next/link";
import { ui, type Locale } from "@/lib/i18n";
import type { Site, Work } from "@/lib/schema";

export default function WorkIndex({
  locale,
  site,
  work,
}: {
  locale: Locale;
  site: Site;
  work: Work[];
}) {
  const t = ui[locale];
  const flagship = work.find((item) => item.flagship) ?? work[0];
  const rest = work.filter((item) => item.slug !== flagship.slug);
  const leadFact = flagship.facts[0];
  const nextFact = flagship.facts[1];

  return (
    <section
      className="section work"
      id="work"
      data-chapter="work"
      aria-labelledby="work-title"
    >
      <div className="container">
        <header className="section__head">
          <h2 id="work-title">{site.work.head}</h2>
          <p className="section__line">{site.work.line}</p>
        </header>

        <article className="work-feature">
          {flagship.cover ? (
            <Link
              className="work-feature__media"
              href={`/${locale}/work/${flagship.slug}`}
              tabIndex={-1}
              aria-hidden="true"
            >
              <img
                src={flagship.cover}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </Link>
          ) : null}

          <div className="work-feature__body">
            <div className="work-feature__copy">
              <div className="work__title-row">
                <h3>
                  <Link
                    className="work__title-link"
                    href={`/${locale}/work/${flagship.slug}`}
                  >
                    {flagship.title}
                  </Link>
                </h3>
                {flagship.sample ? (
                  <span className="tag">{t.sample}</span>
                ) : null}
              </div>
              <p className="work-feature__summary">{flagship.summary}</p>
              <dl className="meta-row">
                <div>
                  <dt>{t.year}</dt>
                  <dd className="num">{flagship.year}</dd>
                </div>
                <div>
                  <dt>{t.role}</dt>
                  <dd>{flagship.role}</dd>
                </div>
                <div>
                  <dt>{t.timeline}</dt>
                  <dd>{flagship.timeline}</dd>
                </div>
              </dl>
              <Link
                className="text-link"
                href={`/${locale}/work/${flagship.slug}`}
              >
                {t.readCasePrefix} {flagship.title}
              </Link>
            </div>

            <div className="work-feature__figure">
              <span className="figure work-feature__value">
                {leadFact.value}
              </span>
              <span className="work-feature__label">{leadFact.label}</span>
              {nextFact ? (
                <span className="work-feature__baseline">
                  {nextFact.value} {nextFact.label.toLowerCase()}
                </span>
              ) : null}
            </div>
          </div>
        </article>

        {rest.length > 0 ? (
          <div className="work-list">
            {rest.map((item) => (
              <article
                className={
                  item.cover ? "work-row" : "work-row work-row--no-media"
                }
                key={item.slug}
              >
                {item.cover ? (
                  <Link
                    className="work-row__media"
                    href={`/${locale}/work/${item.slug}`}
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <img
                      src={item.cover}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>
                ) : null}
                <div className="work-row__body">
                  <div className="work__title-row">
                    <h3>
                      <Link
                        className="work__title-link"
                        href={`/${locale}/work/${item.slug}`}
                      >
                        {item.title}
                      </Link>
                    </h3>
                    {item.sample ? (
                      <span className="tag">{t.sample}</span>
                    ) : null}
                  </div>
                  <p className="work-row__summary">{item.summary}</p>
                  <p className="work-row__result">{item.result}</p>
                  <Link
                    className="text-link"
                    href={`/${locale}/work/${item.slug}`}
                  >
                    {t.readCasePrefix} {item.title}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : null}

        <p className="work__note">{site.work.note}</p>
      </div>
    </section>
  );
}
