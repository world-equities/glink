import React from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import FadeIn from "../../../components/motion/FadeIn";
import Stagger from "../../../components/motion/Stagger";
import StaggerItem from "../../../components/motion/StaggerItem";
import Reveal from "../../../components/motion/Reveal";
import SectionHeading from "../../../components/ui/SectionHeading";
import Eyebrow from "../../../components/ui/Eyebrow";
import Card from "../../../components/ui/Card";

// Inline LinkedIn glyph (lucide-react@1.14 doesn't ship a Linkedin icon).
function LinkedinIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.leadership" });
  return { title: t("title"), description: t("description") };
}

const LEADERS = [
  { key: "ravi", initials: "RK" },
  { key: "anita", initials: "AS" },
  { key: "vikram", initials: "VI" },
  { key: "priya", initials: "PM" },
];

export default async function Leadership({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("leadership");

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://growthlinktech.com/" },
      { "@type": "ListItem", position: 2, name: "Leadership", item: "https://growthlinktech.com/leadership" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <section className="relative bg-gradient-to-b from-brand-900 via-brand-800 to-brand-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-soft opacity-30" aria-hidden="true" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-6 py-20 md:py-28 lg:py-32">
          <Eyebrow className="text-brand-300">{t("hero.eyebrow")}</Eyebrow>
          <Reveal
            as="h1"
            text={t("hero.title")}
            className="font-serif text-[clamp(2.25rem,6vw,4.5rem)] tracking-tight leading-[1.05] text-white max-w-3xl"
          />
          <FadeIn inView={false} delay={0.1}>
            <p className="mt-6 text-lg text-brand-100/90 leading-relaxed max-w-2xl">
              {t("hero.subtitle")}
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-surface py-16 md:py-24 lg:py-32">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <FadeIn>
            <SectionHeading eyebrow={t("section.eyebrow")} title={t("section.title")} />
          </FadeIn>

          <Stagger className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {LEADERS.map((p) => {
              const name = t(`leaders.${p.key}.name`);
              const certs = t.raw(`leaders.${p.key}.certs`);
              return (
                <StaggerItem key={p.key}>
                  <Card interactive className="flex flex-col items-center text-center">
                    <div
                      aria-hidden="true"
                      className="h-16 w-16 rounded-full mb-5 flex items-center justify-center font-serif text-xl font-medium tracking-wide text-white bg-gradient-to-br from-brand-700 to-brand-900 shadow-md ring-1 ring-ink-300/30"
                    >
                      {p.initials}
                    </div>
                    <h3 className="font-serif text-lg text-brand-700">{name}</h3>
                    <Eyebrow className="mt-1 mb-3">{t(`leaders.${p.key}.role`)}</Eyebrow>
                    <p className="text-sm text-ink-700 leading-relaxed mb-4 flex-1">
                      {t(`leaders.${p.key}.bio`)}
                    </p>
                    <div className="flex flex-wrap justify-center gap-1.5 mb-5">
                      {certs.map((c) => (
                        <span
                          key={c}
                          className="text-[11px] px-2 py-1 rounded bg-brand-50 border border-brand-100 text-brand-700"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                    {/* TODO: replace with real LinkedIn URL */}
                    <span
                      className="inline-flex items-center justify-center text-ink-300 cursor-not-allowed mt-auto"
                      title="Coming soon"
                      aria-label={t("linkedinAria", { name })}
                    >
                      <LinkedinIcon className="h-4 w-4" />
                    </span>
                  </Card>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>
    </>
  );
}
