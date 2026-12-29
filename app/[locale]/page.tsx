import type { Metadata } from "next";
import { notFound } from "next/navigation";
import About from "@/components/About";
import Capabilities from "@/components/Capabilities";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import SceneRoot from "@/components/SceneRoot";
import WorkIndex from "@/components/WorkIndex";
import {
  getCredentials,
  getExperience,
  getSite,
  getWork,
} from "@/lib/content";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { sceneLogos } from "@/lib/scene-logos";
import { pageMetadata } from "@/lib/seo";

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
    path: "",
    title: raw === "en" ? "Portfolio" : "Portofolio",
    description: site.metaDescription,
  });
}

export default async function HomePage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const site = getSite(locale);
  const work = getWork(locale);
  const jobs = getExperience(locale);
  const credentials = getCredentials(locale);
  const logos = sceneLogos(site, jobs);

  return (
    <>
      <SceneRoot logos={logos} />
      <main id="main" className="page">
        <Hero locale={locale} site={site} />
        <WorkIndex
          locale={locale}
          site={site}
          work={work}
          limit={3}
          allHref={`/${locale}/work`}
        />
        <Capabilities locale={locale} site={site} />
        <About site={site} />
        <Experience
          locale={locale}
          site={site}
          jobs={jobs}
          credentials={credentials}
        />
        <Contact locale={locale} site={site} />
      </main>
      <Footer locale={locale} site={site} />
    </>
  );
}
