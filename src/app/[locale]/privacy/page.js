import React from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import FadeIn from "../../../components/motion/FadeIn";
import Reveal from "../../../components/motion/Reveal";

const TODAY = new Date().toISOString().slice(0, 10);
const SECTION_KEYS = ["data", "cookies", "thirdParties", "contact", "law"];

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.privacy" });
  return { title: t("title"), description: t("description") };
}

export default async function Privacy({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("legal");
  const tc = await getTranslations("common");

  return (
    <>
      <section className="relative bg-gradient-to-b from-brand-900 via-brand-800 to-brand-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-soft opacity-30" aria-hidden="true" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 py-24 md:py-32">
          <div className="text-xs uppercase tracking-[0.2em] text-brand-300 font-medium mb-4">{t("eyebrow")}</div>
          <Reveal as="h1" text={t("privacy.title")} className="font-serif text-5xl md:text-6xl tracking-tight leading-[1.05] text-white" />
          <p className="mt-4 text-sm text-brand-200">{tc("lastUpdated")}: {TODAY}</p>
        </div>
      </section>

      <section className="bg-surface py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6 flex flex-col gap-10">
          {SECTION_KEYS.map((k) => (
            <FadeIn key={k}>
              <h2 className="font-serif text-2xl text-brand-700 mb-3">{t(`privacy.sections.${k}.h`)}</h2>
              <p className="text-ink-700 leading-relaxed">{t(`privacy.sections.${k}.p`)}</p>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
