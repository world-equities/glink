import React from "react";
import {
  Layers,
  Database,
  Code2,
  ShieldCheck,
  Workflow,
  Users,
  Building2,
  HeartPulse,
  Factory,
  Radio,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "../../i18n/navigation";
import ContactForm from "../../components/ContactForm";
import HeroBackdrop from "../../components/HeroBackdrop";
import Reveal from "../../components/motion/Reveal";
import FadeIn from "../../components/motion/FadeIn";
import Stagger from "../../components/motion/Stagger";
import StaggerItem from "../../components/motion/StaggerItem";
import SectionHeading from "../../components/ui/SectionHeading";
import Eyebrow from "../../components/ui/Eyebrow";
import Card from "../../components/ui/Card";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.home" });
  return {
    title: t("title"),
    description: t("description"),
    twitter: { card: "summary_large_image" },
  };
}

const CAP_ICONS = {
  architecture: Layers,
  s4hana: Database,
  abap: Code2,
  btp: Workflow,
  governance: ShieldCheck,
  talent: Users,
};
const IND_ICONS = {
  bfsi: Building2,
  healthcare: HeartPulse,
  manufacturing: Factory,
  telecom: Radio,
};
const CASE_SLUGS = [
  "ecc-to-s4hana-9-months",
  "btp-extension-suite",
  "fiori-rollout-healthcare",
];

export default async function Home({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const tCases = await getTranslations("caseStudies");
  const tCommon = await getTranslations("common");

  const capabilityKeys = ["architecture", "s4hana", "abap", "btp", "governance", "talent"];
  const industryKeys = ["bfsi", "healthcare", "manufacturing", "telecom"];
  const advantageBullets = ["b1", "b2", "b3", "b4"];
  const heroChips = [t("hero.badge1"), t("hero.badge2"), t("hero.badge3")];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-900 via-brand-800 to-brand-900 text-white">
        <HeroBackdrop />
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-6 py-20 md:py-28 lg:py-32 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-7 flex flex-col gap-7">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-400" aria-hidden="true" />
              <span className="text-[11px] font-medium text-brand-200 uppercase tracking-[0.2em]">
                {t("hero.badge")}
              </span>
            </div>

            <Reveal
              as="h1"
              text={t("hero.title")}
              className="font-serif text-[clamp(2.25rem,6vw,4.5rem)] tracking-tight leading-[1.05] text-white"
            />

            <FadeIn inView={false} delay={0.1}>
              <p className="text-base md:text-[17px] text-brand-100/90 leading-relaxed max-w-xl">
                {t("hero.subtitle")}
              </p>
            </FadeIn>

            <FadeIn inView={false} delay={0.2}>
              <div className="flex flex-wrap gap-2 mt-2">
                {heroChips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-brand-700/40 bg-brand-900/40 px-3 py-1 text-xs font-medium uppercase tracking-wider text-brand-100"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </FadeIn>

            <FadeIn inView={false} delay={0.3} className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
              <Link
                href="/contact"
                className="bg-brand-700 hover:bg-brand-600 text-white px-7 py-3.5 text-sm font-medium transition-colors rounded-md text-center border border-brand-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                {t("hero.ctaPrimary")}
              </Link>
              <Link
                href="/about"
                className="bg-white/5 hover:bg-white/10 text-white border border-white/15 px-7 py-3.5 text-sm font-medium transition-colors rounded-md text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                {t("hero.ctaSecondary")}
              </Link>
            </FadeIn>
          </div>

          {/* Right card — Practice Snapshot inside hero */}
          <FadeIn inView={false} delay={0.35} className="hidden lg:block lg:col-span-5">
            <div className="bg-white/[0.04] backdrop-blur-sm border border-white/10 rounded-2xl p-8 shadow-2xl">
              <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-brand-300 mb-4">
                {t("hero.snapshotEyebrow")}
              </div>
              <dl className="grid grid-cols-2 gap-6">
                <div>
                  <dt className="text-xs text-brand-300">{t("hero.snapshotGoLives")}</dt>
                  <dd className="font-serif text-3xl text-white mt-1">12+</dd>
                </div>
                <div>
                  <dt className="text-xs text-brand-300">{t("hero.snapshotOnTime")}</dt>
                  <dd className="font-serif text-3xl text-white mt-1">94%</dd>
                </div>
                <div>
                  <dt className="text-xs text-brand-300">{t("hero.snapshotYears")}</dt>
                  <dd className="font-serif text-3xl text-white mt-1">15+</dd>
                </div>
                <div>
                  <dt className="text-xs text-brand-300">{t("hero.snapshotSpecialists")}</dt>
                  <dd className="font-serif text-3xl text-white mt-1">40+</dd>
                </div>
              </dl>
              <div className="mt-6 pt-6 border-t border-white/10 text-sm text-brand-100/80">
                {t("hero.snapshotFooter")}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Trust strip — logo placeholders only, no visible text labels */}
      <section className="bg-surface border-b border-ink-300/40">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-12">
          <FadeIn className="text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-ink-500 mb-8">
              {t("trust.line")}
            </p>
            {/* TODO: replace with real client logo SVGs */}
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 grayscale opacity-60">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  aria-label="Client logo placeholder"
                  className="h-10 w-28 rounded bg-ink-300/40"
                />
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="bg-surface py-16 md:py-24 lg:py-32">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <FadeIn>
            <SectionHeading
              eyebrow={t("capabilities.eyebrow")}
              title={t("capabilities.title")}
              description={t("capabilities.subtitle")}
            />
          </FadeIn>

          <Stagger className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {capabilityKeys.map((k) => {
              const Icon = CAP_ICONS[k];
              return (
                <StaggerItem key={k}>
                  <Card interactive className="flex flex-col">
                    <div className="w-11 h-11 rounded-lg bg-brand-50 border border-brand-100 flex items-center justify-center mb-5" aria-hidden="true">
                      <Icon className="w-5 h-5 text-brand-700" />
                    </div>
                    <h3 className="font-serif text-2xl text-brand-700 mb-2">
                      {t(`capabilities.items.${k}.title`)}
                    </h3>
                    <p className="text-sm text-ink-700 leading-relaxed flex-1">
                      {t(`capabilities.items.${k}.body`)}
                    </p>
                  </Card>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Advantage — text + bullets only (stats removed; lived in hero snapshot) */}
      <section className="bg-surface-sunken py-16 md:py-24 lg:py-32 border-y border-ink-300/40">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <FadeIn>
            <SectionHeading
              eyebrow={t("advantage.eyebrow")}
              title={t("advantage.title")}
              description={t("advantage.subtitle")}
            />
            <ul className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              {advantageBullets.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-ink-700">{t(`advantage.bullets.${b}`)}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-surface py-16 md:py-24 lg:py-32">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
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
                    <h3 className="font-serif text-xl text-brand-700 mb-2">
                      {t(`industries.items.${k}.name`)}
                    </h3>
                    <p className="text-sm text-ink-700 leading-relaxed flex-1">
                      {t(`industries.items.${k}.body`)}
                    </p>
                  </Card>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Engagement Model */}
      <section className="bg-surface-sunken py-16 md:py-24 lg:py-32 border-y border-ink-300/40">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <FadeIn>
            <SectionHeading
              eyebrow={t("engagement.eyebrow")}
              title={t("engagement.title")}
              description={t("engagement.subtitle")}
              align="center"
              className="mx-auto"
            />
          </FadeIn>
          <Stagger className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {["delivery", "talent"].map((m) => (
              <StaggerItem key={m}>
                <Card interactive className="flex flex-col p-8 md:p-10">
                  <h3 className="font-serif text-2xl md:text-3xl text-brand-700 mb-4">
                    {t(`engagement.models.${m}.title`)}
                  </h3>
                  <p className="text-ink-700 mb-6 leading-relaxed">
                    {t(`engagement.models.${m}.body`)}
                  </p>
                  <ul className="flex flex-col gap-3 text-sm text-ink-700 mt-auto">
                    {["b1", "b2", "b3"].map((b) => (
                      <li key={b} className="flex items-center gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-400" aria-hidden="true" />
                        {t(`engagement.models.${m}.bullets.${b}`)}
                      </li>
                    ))}
                  </ul>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Case studies preview */}
      <section className="bg-surface py-16 md:py-24 lg:py-32">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <SectionHeading
                eyebrow={t("caseStudiesPreview.eyebrow")}
                title={t("caseStudiesPreview.title")}
                description={t("caseStudiesPreview.subtitle")}
              />
              <Link
                href="/case-studies"
                className="text-sm font-medium text-brand-700 hover:text-brand-600 inline-flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 rounded-sm"
              >
                {tCommon("viewAll")}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </FadeIn>

          <Stagger className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {CASE_SLUGS.map((slug) => (
              <StaggerItem key={slug}>
                <Card
                  as={Link}
                  href={`/case-studies/${slug}`}
                  interactive
                  className="group flex flex-col no-underline"
                >
                  <Eyebrow className="mb-2">
                    {tCases(`items.${slug}.industry`)}
                  </Eyebrow>
                  <h3 className="font-serif text-xl text-brand-700 mt-1 mb-3 leading-snug no-underline">
                    {tCases(`items.${slug}.headline`)}
                  </h3>
                  <p className="text-sm text-ink-700 leading-relaxed mb-5 flex-1">
                    {tCases(`items.${slug}.summary`)}
                  </p>
                  <div className="text-xs text-ink-500 mb-4">
                    {tCases("metricLabel")}:{" "}
                    <span className="text-brand-700 font-medium">
                      {tCases(`items.${slug}.metric`)}
                    </span>
                  </div>
                  <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-brand-700 group-hover:text-accent-500 transition-colors">
                    {tCommon("readMore")}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA / Contact */}
      <section id="contact" className="bg-surface-dark text-white py-16 md:py-24 lg:py-32 border-t border-ink-300/10">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="bg-white/[0.03] border border-white/10 p-6 sm:p-8 md:p-12 rounded-2xl grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            <FadeIn>
              <Eyebrow className="text-brand-300">{t("cta.eyebrow")}</Eyebrow>
              <h2 className="font-serif text-3xl md:text-5xl tracking-tight leading-tight text-white mb-5">
                {t("cta.title")}
              </h2>
              <p className="text-brand-100/80 mb-8 leading-relaxed">
                {t("cta.subtitle")}
              </p>
              <div className="flex flex-col gap-5 text-sm">
                <div>
                  <div className="text-xs uppercase tracking-[0.15em] text-brand-300 mb-1">
                    {t("cta.directLine")}
                  </div>
                  <a
                    href={`tel:${tCommon("phone").replace(/\s+/g, "")}`}
                    className="text-white hover:text-accent-400 transition-colors"
                  >
                    {tCommon("phone")}
                  </a>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.15em] text-brand-300 mb-1">
                    {t("cta.emailLabel")}
                  </div>
                  <a
                    href={`mailto:${tCommon("email")}`}
                    className="text-white hover:text-accent-400 transition-colors"
                  >
                    {tCommon("email")}
                  </a>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="bg-surface-raised text-ink-900 p-6 md:p-8 rounded-xl">
                <ContactForm />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
