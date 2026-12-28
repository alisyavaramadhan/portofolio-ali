import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CaseScene from "@/components/CaseScene";
import Footer from "@/components/Footer";
import Markdown from "@/components/Markdown";
import ProjectFrame from "@/components/ProjectFrame";
import { getSite, getWork } from "@/lib/content";
import { isLocale, locales, ui, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getWork(locale).map((item) => ({ locale, slug: item.slug })),
  );
}

type Block = {
  heading: string;
  body: string;
};

function splitBlocks(markdown: string): Block[] {
  const blocks: Block[] = [];
  let heading: string | null = null;
  let lines: string[] = [];

  const flush = () => {
    if (heading === null) return;
    blocks.push({ heading, body: lines.join("\n").trim() });
  };

  for (const line of markdown.split(/\r?\n/)) {
    const match = /^##\s+(.+?)\s*$/.exec(line);
    if (match && !line.startsWith("###")) {
      flush();
      heading = match[1];
      lines = [];
    } else if (heading !== null) {
      lines.push(line);
    }
  }
  flush();

  return blocks;
}

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const work = getWork(raw).find((item) => item.slug === slug);
  if (!work) notFound();
  return pageMetadata({
    locale: raw,
    path: `/work/${slug}`,
    title: `${work.title} ${ui[raw].caseStudySuffix}`,
    description: work.summary,
  });
}

export default async function WorkPage({ params }: Props) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const works = getWork(locale);
  const work = works.find((item) => item.slug === slug);
  if (!work) notFound();

  const site = getSite(locale);
  const t = ui[locale];
  const index = works.findIndex((item) => item.slug === slug);
  const next = works[(index + 1) % works.length];
  const hasNext = next.slug !== work.slug;
  const blocks = splitBlocks(work.body);
  const details: { label: string; value: string | undefined }[] = [
    { label: t.problem, value: work.problem },
    { label: t.myRole, value: work.role },
    { label: t.teamSize, value: work.teamSize },
    { label: t.contribution, value: work.contribution },
    { label: t.solution, value: work.solution },
    { label: t.technology, value: work.stack.join(", ") },
    { label: t.result, value: work.result },
    { label: t.year, value: work.year },
    {
      label: t.projectType,
      value: work.projectType ? t.projectTypes[work.projectType] : undefined,
    },
    { label: t.timeline, value: work.timeline },
  ];
  const visibleDetails = details.filter(
    (detail): detail is { label: string; value: string } =>
      Boolean(detail.value && detail.value.trim()),
  );
  const isDirectVideo =
    work.video !== undefined &&
    /\.(mp4|webm|ogv|mov)(\?.*)?$/i.test(work.video);

  return (
    <>
      <main id="main" className="page case-page">
        <article className="case">
          <section className="case-cover" aria-labelledby="case-title">
            <div className="container case-cover__inner">
              <div className="case-cover__head">
                <div className="case__title-row">
                  <h1 id="case-title">{work.title}</h1>
                  {work.sample ? <span className="tag">{t.sample}</span> : null}
                </div>
                <p className="case__summary">{work.summary}</p>
              </div>

              <figure className="case__figure">
                {work.cover ? (
                  <ProjectFrame
                    tone="strong"
                    details={{
                      frame: work.frame,
                      title: work.title,
                      stack: work.stack,
                      index,
                      total: works.length,
                    }}
                  >
                    <img
                      src={work.cover}
                      alt={`${t.coverImage}: ${work.title}`}
                      fetchPriority="high"
                      decoding="async"
                    />
                  </ProjectFrame>
                ) : (
                  <ProjectFrame tone="strong" ratio="canvas">
                    <CaseScene scene={work.scene} />
                  </ProjectFrame>
                )}
                {!work.cover && work.sceneCaption ? (
                  <figcaption className="case__caption">
                    {work.sceneCaption}
                  </figcaption>
                ) : null}
              </figure>
            </div>
          </section>

          {work.facts.length > 0 ? (
            <section
              className="case-results"
              aria-labelledby="case-facts-title"
            >
              <div className="container case-results__grid">
                <div className="case-results__head">
                  <h2 id="case-facts-title">{t.glance}</h2>
                </div>
                <dl className="facts">
                  {work.facts.map((fact) => (
                    <div className="facts__row" key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          ) : null}

          <section
            className="case-details"
            aria-labelledby="case-details-title"
          >
            <div className="container case-details__grid">
              <div className="case-details__head">
                <h2 id="case-details-title">{t.caseDetails}</h2>
              </div>
              <dl className="case-details__list">
                {visibleDetails.map((detail) => (
                  <div className="case-details__row" key={detail.label}>
                    <dt>{detail.label}</dt>
                    <dd>{detail.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className="case-narrative">
            <div className="container">
              {blocks.map((block) => (
                <div className="case-block" key={block.heading}>
                  <h2>{block.heading}</h2>
                  <div className="case-block__body">
                    <Markdown>{block.body}</Markdown>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {work.gallery.length > 0 || work.video ? (
            <section
              className="case-gallery"
              aria-labelledby="case-gallery-title"
            >
              <div className="container">
                <h2 id="case-gallery-title" className="case-gallery__title">
                  {t.gallery}
                </h2>
                {work.gallery.length > 0 ? (
                  <div className="case-gallery__grid">
                    {work.gallery.map((item, itemIndex) => (
                      <figure
                        className="case-gallery__item"
                        key={`${item.image}-${itemIndex}`}
                      >
                        <ProjectFrame tone="strong">
                          <img
                            src={item.image}
                            alt={
                              item.alt?.trim() ||
                              `${work.title} — ${t.gallery} ${itemIndex + 1}`
                            }
                            loading="lazy"
                            decoding="async"
                          />
                        </ProjectFrame>
                        {item.caption ? (
                          <figcaption>{item.caption}</figcaption>
                        ) : null}
                      </figure>
                    ))}
                  </div>
                ) : null}
                {work.video && isDirectVideo ? (
                  <figure className="case-video">
                    <ProjectFrame tone="strong" ratio="auto">
                      <video controls preload="metadata" src={work.video}>
                        {t.videoDemo}
                      </video>
                    </ProjectFrame>
                  </figure>
                ) : null}
              </div>
            </section>
          ) : null}

          <section className="case-foot" aria-label={t.links}>
            <div className="container case-foot__inner">
              {work.sample ? (
                <p className="case__sample-note">{t.sampleNote}</p>
              ) : null}
              <div className="case-foot__row">
                {work.repo || work.demo || work.video ? (
                  <div className="case__links">
                    {work.repo ? (
                      <a
                        className="btn btn--secondary"
                        href={work.repo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t.repository}
                      </a>
                    ) : null}
                    {work.demo ? (
                      <a
                        className="btn btn--secondary"
                        href={work.demo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t.demo}
                      </a>
                    ) : null}
                    {work.video ? (
                      <a
                        className="btn btn--secondary"
                        href={work.video}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t.videoDemo}
                      </a>
                    ) : null}
                  </div>
                ) : (
                  <span />
                )}
                <nav className="case__nav" aria-label={t.linksLabel}>
                  <Link className="text-link" href={`/${locale}/work`}>
                    {t.backToWork}
                  </Link>
                  {hasNext ? (
                    <Link
                      className="text-link"
                      href={`/${locale}/work/${next.slug}`}
                    >
                      {t.nextCase}: {next.title}
                    </Link>
                  ) : null}
                </nav>
              </div>
            </div>
          </section>
        </article>
      </main>
      <Footer locale={locale} site={site} />
    </>
  );
}
