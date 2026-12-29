import Link from "next/link";
import ProjectFrame from "@/components/ProjectFrame";
import { ui, type Locale } from "@/lib/i18n";
import type { Site, Work } from "@/lib/schema";

export default function WorkIndex({
  locale,
  site,
  work,
  limit,
  heading,
  headingLevel = "h2",
  allHref,
  restOrder = "oldest-first",
}: {
  locale: Locale;
  site: Site;
  work: Work[];
  limit?: number;
  heading?: string;
  headingLevel?: "h1" | "h2";
  allHref?: string;
  restOrder?: "oldest-first" | "newest-first";
}) {
  const t = ui[locale];
  const flagship = work.find((item) => item.flagship) ?? work[0];
  const flagshipIndex = work.findIndex((item) => item.slug === flagship.slug);
  const restWithIndex = work
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => item.slug !== flagship.slug);
  const rest =
    restOrder === "newest-first"
      ? restWithIndex
          .sort((a, b) => b.index - a.index)
          .map(({ item }) => item)
      : restWithIndex.map(({ item }) => item);
  const shownRest =
    typeof limit === "number" ? rest.slice(0, Math.max(0, limit - 1)) : rest;
  const leadFact = flagship.facts[0];
  const nextFact = flagship.facts[1];
  const title = heading ?? site.work.head;

  return (
    <section
      className="section work"
      id="work"
      data-chapter="work"
      aria-labelledby="work-title"
    >
      <div className="container">
        <header className="section__head">
          {headingLevel === "h1" ? (
            <h1 id="work-title">{title}</h1>
          ) : (
            <h2 id="work-title">{title}</h2>
          )}
          <p className="section__line">{site.work.line}</p>
        </header>

        <article className="work-feature">
          {flagship.cover ? (
            <ProjectFrame
              href={`/${locale}/work/${flagship.slug}`}
              tone="soft"
              interactive
              decorative
              details={{
                frame: flagship.frame,
                title: flagship.title,
                stack: flagship.stack,
                index: flagshipIndex,
                total: work.length,
              }}
            >
              <img
                src={flagship.cover}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </ProjectFrame>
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
                {flagship.projectType ? (
                  <span className="tag tag--type">
                    {t.projectTypes[flagship.projectType]}
                  </span>
                ) : null}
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

            {leadFact ? (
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
            ) : null}
          </div>
        </article>

        {shownRest.length > 0 ? (
          <div className="work-list">
            {shownRest.map((item) => (
              <article
                className={
                  item.cover ? "work-row" : "work-row work-row--no-media"
                }
                key={item.slug}
              >
                {item.cover ? (
                  <ProjectFrame
                    href={`/${locale}/work/${item.slug}`}
                    tone="soft"
                    interactive
                    decorative
                    details={{
                      frame: item.frame,
                      title: item.title,
                      stack: item.stack,
                      index: work.findIndex(
                        (entry) => entry.slug === item.slug,
                      ),
                      total: work.length,
                    }}
                  >
                    <img
                      src={item.cover}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </ProjectFrame>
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
                    {item.projectType ? (
                      <span className="tag tag--type">
                        {t.projectTypes[item.projectType]}
                      </span>
                    ) : null}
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

        <div className="work__foot">
          <p className="work__note">{site.work.note}</p>
          {allHref ? (
            <Link className="btn btn--secondary work__all" href={allHref}>
              {t.allWork} ({work.length})
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
