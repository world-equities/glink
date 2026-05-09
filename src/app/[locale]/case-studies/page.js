import React from "react";
import { ArrowRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import FadeIn from "../../../components/motion/FadeIn";
import Stagger from "../../../components/motion/Stagger";
import StaggerItem from "../../../components/motion/StaggerItem";
import Reveal from "../../../components/motion/Reveal";
import SectionHeading from "../../../components/ui/SectionHeading";
import Card from "../../../components/ui/Card";
import { caseStudySlugs } from "./slugs";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.caseStudies" });
  return { title: t("title"), description: t("description") };
}

export default async function CaseStudiesIndex({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("caseStudies");
  const tc = await getTranslations("common");

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://growthlinktech.com/" },
      { "@type": "ListItem", position: 2, name: "Case Studies", item: "https://growthlinktech.com/case-studies" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <section className="relative bg-gradient-to-b from-brand-900 via-brand-800 to-brand-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-soft opacity-30" aria-hidden="true" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 md:py-32">
          <div className="text-xs uppercase tracking-[0.2em] text-brand-300 font-medium mb-4">{t("hero.eyebrow")}</div>
          <Reveal as="h1" text={t("hero.title")} className="font-serif text-5xl md:text-7xl tracking-tight leading-[1.05] text-white max-w-3xl" />
          <FadeIn>
            <p className="mt-6 text-lg text-brand-100/90 leading-relaxed max-w-2xl">{t("hero.subtitle")}</p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-surface py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn>
            <SectionHeading eyebrow={t("section.eyebrow")} title={t("section.title")} />
          </FadeIn>
          <Stagger className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {caseStudySlugs.map((slug) => (
              <StaggerItem key={slug}>
                <Card
                  as={Link}
                  href={`/case-studies/${slug}`}
                  interactive
                  className="group flex flex-col no-underline"
                >
                  <span className="text-[11px] uppercase tracking-[0.2em] text-brand-500 font-medium">
                    {t(`items.${slug}.industry`)}
                  </span>
                  <h3 className="font-serif text-xl text-brand-700 mt-3 mb-3 leading-snug no-underline">
                    {t(`items.${slug}.headline`)}
                  </h3>
                  <p className="text-sm text-ink-700 leading-relaxed mb-5 flex-1">{t(`items.${slug}.summary`)}</p>
                  <div className="text-xs text-ink-500 mb-4">
                    {t("metricLabel")}: <span className="text-brand-700 font-medium">{t(`items.${slug}.metric`)}</span>
                  </div>
                  <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-brand-700 group-hover:text-accent-500 transition-colors">
                    {tc("readMore")}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
