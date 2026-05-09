import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import ContactForm from "../../../components/ContactForm";
import FadeIn from "../../../components/motion/FadeIn";
import Reveal from "../../../components/motion/Reveal";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.contact" });
  return { title: t("title"), description: t("description") };
}

export default async function Contact({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const tc = await getTranslations("common");

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://growthlinktech.com/" },
      { "@type": "ListItem", position: 2, name: "Contact", item: "https://growthlinktech.com/contact" },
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
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <FadeIn>
            <h2 className="font-serif text-2xl text-brand-700 mb-3">{t("directComm.title")}</h2>
            <p className="text-ink-700 mb-10 leading-relaxed">{t("directComm.body")}</p>

            <div className="flex flex-col gap-6">
              <a href={`tel:${tc("phone").replace(/\s+/g, "")}`} className="flex items-start gap-4 group">
                <div className="bg-brand-50 border border-brand-100 p-3 rounded-lg shrink-0" aria-hidden="true">
                  <Phone className="w-5 h-5 text-brand-700" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.15em] text-brand-500 font-medium mb-1">{t("callUs")}</div>
                  <p className="text-ink-900 group-hover:text-brand-700 transition-colors">{tc("phone")}</p>
                </div>
              </a>

              <a href={`mailto:${tc("email")}`} className="flex items-start gap-4 group">
                <div className="bg-brand-50 border border-brand-100 p-3 rounded-lg shrink-0" aria-hidden="true">
                  <Mail className="w-5 h-5 text-brand-700" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.15em] text-brand-500 font-medium mb-1">{t("emailUs")}</div>
                  <p className="text-ink-900 group-hover:text-brand-700 transition-colors">{tc("email")}</p>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <div className="bg-brand-50 border border-brand-100 p-3 rounded-lg shrink-0" aria-hidden="true">
                  <MapPin className="w-5 h-5 text-brand-700" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.15em] text-brand-500 font-medium mb-1">{t("office")}</div>
                  <p className="text-ink-900 leading-relaxed">
                    {tc("addressLine1")}<br />
                    {tc("addressLine2")}<br />
                    {tc("addressLine3")}
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="bg-surface-raised border border-ink-300/40 p-6 md:p-8 rounded-2xl shadow-sm">
              <h3 className="font-serif text-xl text-brand-700 mb-5">{t("sendMessage")}</h3>
              <ContactForm />
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
