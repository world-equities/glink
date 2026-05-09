import React from "react";
import {
  Award, Users, Workflow, Database, Cloud, ScrollText,
  Building2, HeartPulse, Factory, Radio,
} from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import FadeIn from "../../../components/motion/FadeIn";
import Stagger from "../../../components/motion/Stagger";
import StaggerItem from "../../../components/motion/StaggerItem";
import Reveal from "../../../components/motion/Reveal";
import SectionHeading from "../../../components/ui/SectionHeading";
import Card from "../../../components/ui/Card";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.about" });
  return { title: t("title"), description: t("description") };
}

const EDGE_ICONS = { practitioner: Award, noBench: Users, hybrid: Workflow, s4hana: Database, btp: Cloud, governance: ScrollText };
const IND_ICONS = { bfsi: Building2, healthcare: HeartPulse, manufacturing: Factory, telecom: Radio };

export default async function About({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const tc = await getTranslations("common");

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://growthlinktech.com/" },
      { "@type": "ListItem", position: 2, name: tc("companyName"), item: "https://growthlinktech.com/about" },
    ],
  };

  const edgeKeys = ["practitioner", "noBench", "hybrid", "s4hana", "btp", "governance"];
  const industryKeys = ["bfsi", "healthcare", "manufacturing", "telecom"];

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
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <FadeIn>
            <SectionHeading eyebrow={t("who.eyebrow")} title={t("who.title")} />
            <div className="mt-6 flex flex-col gap-4 text-ink-700 leading-relaxed">
              <p>{t("who.p1")}</p>
              <p>{t("who.p2")}</p>
              <p>{t("who.p3")}</p>
            </div>
          </FadeIn>

          <Stagger className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
            {["activate", "specialists"].map((c) => (
              <StaggerItem key={c}>
                <Card interactive className="flex flex-col">
                  <h3 className="font-serif text-xl text-brand-700 mb-2">{t(`who.cards.${c}.title`)}</h3>
                  <p className="text-sm text-ink-700 leading-relaxed flex-1">{t(`who.cards.${c}.body`)}</p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-brand-50 py-24 md:py-32 border-y border-ink-300/40">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn>
            <SectionHeading eyebrow={t("edge.eyebrow")} title={t("edge.title")} description={t("edge.subtitle")} />
          </FadeIn>
          <Stagger className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {edgeKeys.map((k) => {
              const Icon = EDGE_ICONS[k];
              return (
                <StaggerItem key={k}>
                  <Card interactive className="flex flex-col">
                    <div className="w-11 h-11 rounded-lg bg-brand-50 border border-brand-100 flex items-center justify-center mb-5" aria-hidden="true">
                      <Icon className="w-5 h-5 text-brand-700" />
                    </div>
                    <h3 className="font-serif text-xl text-brand-700 mb-2">{t(`edge.items.${k}.title`)}</h3>
                    <p className="text-sm text-ink-700 leading-relaxed flex-1">{t(`edge.items.${k}.body`)}</p>
                  </Card>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section className="bg-surface py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn>
            <SectionHeading eyebrow={t("industries.eyebrow")} title={t("industries.title")} />
          </FadeIn>
          <Stagger className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {industryKeys.map((k) => {
              const Icon = IND_ICONS[k];
              return (
                <StaggerItem key={k}>
                  <Card interactive className="flex flex-col">
                    <Icon className="w-6 h-6 text-brand-700 mb-4" aria-hidden="true" />
                    <h3 className="font-serif text-lg text-brand-700 mb-2">{t(`industries.items.${k}.name`)}</h3>
                    <p className="text-sm text-ink-700 leading-relaxed flex-1">{t(`industries.items.${k}.body`)}</p>
                  </Card>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section className="bg-surface-dark text-white py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-5">{t("cta.title")}</h2>
          <p className="text-brand-100/80 mb-8 leading-relaxed">{t("cta.subtitle")}</p>
          <Link href="/contact" className="inline-block bg-brand-700 hover:bg-brand-600 text-white px-7 py-3.5 text-sm font-medium transition-colors rounded-md border border-brand-500/40">
            {t("cta.button")}
          </Link>
        </div>
      </section>
    </>
  );
}
