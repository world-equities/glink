import React from "react";
import { Briefcase, GraduationCap, Users, Zap } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import FadeIn from "../../../components/motion/FadeIn";
import Stagger from "../../../components/motion/Stagger";
import StaggerItem from "../../../components/motion/StaggerItem";
import Reveal from "../../../components/motion/Reveal";
import SectionHeading from "../../../components/ui/SectionHeading";
import Card from "../../../components/ui/Card";
import CareerInteractive from "./CareerInteractive";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.careers" });
  return { title: t("title"), description: t("description") };
}

const ROLE_KEYS = ["ficoConsultant", "abapDev", "mmSdConsultant", "architect"];
const BENEFIT_ICONS = { real: Briefcase, cert: GraduationCap, peers: Users };
const BENEFIT_KEYS = ["real", "cert", "peers"];
function jobPostingJsonLd(role) {
  const today = new Date().toISOString().slice(0, 10);
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: role.title,
    description: role.description,
    datePosted: today,
    employmentType: "FULL_TIME",
    hiringOrganization: { "@type": "Organization", name: "Growth Link Tech Solutions", sameAs: "https://growthlinktech.com" },
    jobLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressLocality: role.location.includes("Chennai") ? "Chennai" : "Remote", addressCountry: "IN" },
    },
    applicantLocationRequirements: { "@type": "Country", name: "India" },
    directApply: true,
  };
}

export default async function Career({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("careers");

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://growthlinktech.com/" },
      { "@type": "ListItem", position: 2, name: "Careers", item: "https://growthlinktech.com/career" },
    ],
  };

  const roles = ROLE_KEYS.map((k) => ({
    title: t(`roles.${k}.title`),
    type: t(`roles.${k}.type`),
    location: t(`roles.${k}.location`),
    description: t(`roles.${k}.description`),
    requirements: t.raw(`roles.${k}.requirements`),
  }));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {roles.map((r) => (
        <script
          key={r.title}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingJsonLd(r)) }}
        />
      ))}

      <section className="relative bg-gradient-to-b from-brand-900 via-brand-800 to-brand-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-soft opacity-30" aria-hidden="true" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 md:py-32">
          <div className="text-xs uppercase tracking-[0.2em] text-brand-300 font-medium mb-4">{t("hero.eyebrow")}</div>
          <Reveal as="h1" text={t("hero.title")} className="font-serif text-5xl md:text-7xl tracking-tight leading-[1.05] text-white max-w-3xl" />
          <FadeIn>
            <p className="mt-6 text-lg text-brand-100/90 leading-relaxed max-w-2xl">{t("hero.subtitle")}</p>
          </FadeIn>
          <FadeIn>
            <p className="mt-4 text-sm text-brand-200/90 max-w-2xl">{t("hero.hireNote")}</p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-surface py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn>
            <SectionHeading eyebrow={t("benefits.eyebrow")} title={t("benefits.title")} description={t("benefits.subtitle")} />
          </FadeIn>

          <Stagger className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {BENEFIT_KEYS.map((k) => {
              const Icon = BENEFIT_ICONS[k];
              return (
                <StaggerItem key={k}>
                  <Card interactive className="flex flex-col">
                    <div className="w-11 h-11 rounded-lg bg-brand-50 border border-brand-100 flex items-center justify-center mb-5" aria-hidden="true">
                      <Icon className="w-5 h-5 text-brand-700" />
                    </div>
                    <h3 className="font-serif text-xl text-brand-700 mb-2">{t(`benefits.items.${k}.title`)}</h3>
                    <p className="text-sm text-ink-700 leading-relaxed">{t(`benefits.items.${k}.body`)}</p>
                  </Card>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section className="bg-brand-50 py-24 md:py-32 border-y border-ink-300/40">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn>
            <SectionHeading eyebrow={t("openings.eyebrow")} title={t("openings.title")} description={t("openings.subtitle")} />
          </FadeIn>
          <div className="mt-14">
            <CareerInteractive
              roles={roles}
              applyLabel={t("apply")}
              requirementsLabel={t("requirementsLabel")}
            />
          </div>
        </div>
      </section>

      <section className="bg-surface py-20 md:py-24">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <Zap className="w-6 h-6 text-brand-700 mx-auto mb-4" aria-hidden="true" />
          <h2 className="font-serif text-3xl md:text-4xl text-brand-700 mb-5">{t("noRole.title")}</h2>
          <p className="text-ink-700 mb-8 leading-relaxed">{t("noRole.subtitle")}</p>
          <Link href="/contact" className="inline-block bg-brand-700 hover:bg-brand-600 text-white px-7 py-3.5 text-sm font-medium transition-colors rounded-md">
            {t("noRole.button")}
          </Link>
        </div>
      </section>
    </>
  );
}
