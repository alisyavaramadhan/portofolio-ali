import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import SceneRoot from "@/components/SceneRoot";
import WorkIndex from "@/components/WorkIndex";
import { getExperience, getSite, getWork } from "@/lib/content";
import { isLocale, locales, ui, type Locale } from "@/lib/i18n";
import { sceneLogos } from "@/lib/scene-logos";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const site = getSite(raw);
  return pageMetadata({
    locale: raw,
    path: "/work",
    title: raw === "en" ? "Work" : "Karya",
    description: site.work.line,
  });
}

export default async function WorkPage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const site = getSite(locale);
  const work = getWork(locale);
  const logos = sceneLogos(site, getExperience(locale));

  return (
    <>
      <SceneRoot logos={logos} />
      <main id="main" className="page work-page">
        <WorkIndex
          locale={locale}
          site={site}
          work={work}
          heading={ui[locale].backToWork}
          headingLevel="h1"
          restOrder="newest-first"
        />
      </main>
      <Footer locale={locale} site={site} />
    </>
  );
}
