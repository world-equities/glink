import React from "react";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "../../../../i18n/navigation";
import { routing } from "../../../../i18n/routing";
import FadeIn from "../../../../components/motion/FadeIn";
import Reveal from "../../../../components/motion/Reveal";
import { caseStudySlugs } from "../slugs";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    caseStudySlugs.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  if (!caseStudySlugs.includes(slug)) return {};
  const t = await getTranslations({ locale, namespace: "caseStudies" });
  return {
    title: `${t(`items.${slug}.headline`)} — ${t("hero.eyebrow")}`,
    description: t(`items.${slug}.summary`),
  };
}

export default async function CaseStudyDetail({ params }) {
  const { locale, slug } = await params;
  if (!caseStudySlugs.includes(slug)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("caseStudies");
  const tc = await getTranslations("common");

  const headline = t(`items.${slug}.headline`);
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://growthlinktech.com/" },
      { "@type": "ListItem", position: 2, name: "Case Studies", item: "https://growthlinktech.com/case-studies" },
      { "@type": "ListItem", position: 3, name: headline, item: `https://growthlinktech.com/case-studies/${slug}` },
    ],
  };

  const body = t.raw(`items.${slug}.body`);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <section className="relative bg-gradient-to-b from-brand-900 via-brand-800 to-brand-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-soft opacity-30" aria-hidden="true" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 py-24 md:py-32">
          <Link href="/case-studies" className="inline-flex items-center gap-2 text-sm text-brand-200 hover:text-white mb-6">
            <ArrowLeft className="w-4 h-4" /> {tc("allCaseStudies")}
          </Link>
          <div className="text-xs uppercase tracking-[0.2em] text-brand-300 font-medium mb-4">{t(`items.${slug}.industry`)}</div>
          <Reveal as="h1" text={headline} className="font-serif text-4xl md:text-6xl tracking-tight leading-[1.05] text-white" />
          <FadeIn>
            <p className="mt-6 text-lg text-brand-100/90 leading-relaxed">{t(`items.${slug}.summary`)}</p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-surface py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn>
            <div className="bg-brand-50 border border-brand-100 rounded-xl p-6 mb-10">
              <div className="text-xs uppercase tracking-[0.2em] text-brand-500 font-medium mb-1">{t("metricLabel")}</div>
              <div className="font-serif text-3xl text-brand-700">{t(`items.${slug}.metric`)}</div>
            </div>
          </FadeIn>

          <article className="flex flex-col gap-5 text-ink-700 leading-relaxed">
            {body.map((p, i) => (
              <FadeIn key={i}>
                <p>{p}</p>
              </FadeIn>
            ))}
          </article>

          <FadeIn>
            <div className="mt-12 pt-8 border-t border-ink-300/40">
              <Link href="/contact" className="inline-block bg-brand-700 hover:bg-brand-600 text-white px-7 py-3.5 text-sm font-medium transition-colors rounded-md">
                {tc("discussSimilar")}
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
