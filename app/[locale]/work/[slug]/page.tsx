import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CaseScene from "@/components/CaseScene";
import Footer from "@/components/Footer";
import Markdown from "@/components/Markdown";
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
                <dl className="meta-row case__meta">
                  <div>
                    <dt>{t.year}</dt>
                    <dd className="num">{work.year}</dd>
                  </div>
                  <div>
                    <dt>{t.role}</dt>
                    <dd>{work.role}</dd>
                  </div>
                  <div>
                    <dt>{t.timeline}</dt>
                    <dd>{work.timeline}</dd>
                  </div>
                  <div>
                    <dt>{t.stack}</dt>
                    <dd>{work.stack.join(", ")}</dd>
                  </div>
                </dl>
              </div>

              <figure className="case__figure">
                <div className="case__canvas">
                  <CaseScene scene={work.scene} />
                </div>
                {work.sceneCaption ? (
                  <figcaption className="case__caption">
                    {work.sceneCaption}
                  </figcaption>
                ) : null}
              </figure>
            </div>
          </section>

          <section className="case-results" aria-labelledby="case-results-title">
            <div className="container case-results__grid">
              <div className="case-results__head">
                <h2 id="case-results-title">{t.results}</h2>
              </div>
              <div className="metrics-wrap">
                <table className="metrics">
                  <caption className="visually-hidden">{t.results}</caption>
                  <thead>
                    <tr>
                      <th scope="col">{t.metric}</th>
                      <th scope="col">{t.baseline}</th>
                      <th scope="col">{t.mine}</th>
                      <th scope="col">{t.delta}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {work.metrics.map((metric) => (
                      <tr key={metric.label}>
                        <th scope="row">{metric.label}</th>
                        <td className="num" data-label={t.baseline}>
                          {metric.baseline}
                        </td>
                        <td className="num" data-label={t.mine}>
                          {metric.mine}
                        </td>
                        <td
                          className="num metrics__delta"
                          data-label={t.delta}
                        >
                          {metric.delta}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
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

          <section className="case-foot" aria-label={t.links}>
            <div className="container case-foot__inner">
              {work.sample ? (
                <p className="case__sample-note">{t.sampleNote}</p>
              ) : null}
              <div className="case-foot__row">
                {work.repo || work.demo ? (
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
                  </div>
                ) : (
                  <span />
                )}
                <nav className="case__nav" aria-label={t.linksLabel}>
                  <Link className="text-link" href={`/${locale}#work`}>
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
