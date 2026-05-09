import React from "react";
import { getTranslations } from "next-intl/server";
import { Phone, Mail, MapPin } from "lucide-react";
import { Link } from "../i18n/navigation";

export default async function Footer() {
  const t = await getTranslations("footer");
  const tc = await getTranslations("common");

  const linkCols = [
    {
      h: t("company"),
      items: [
        { href: "/about", label: t("links.about") },
        { href: "/leadership", label: t("links.leadership") },
        { href: "/career", label: t("links.careers") },
        { href: "/contact", label: t("links.contact") },
      ],
    },
  ];

  return (
    <footer
      className="bg-surface-dark text-ink-300 py-16 md:py-20 border-t border-ink-300/10"
      role="contentinfo"
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 mb-12 md:mb-16">
          <div className="md:col-span-6 lg:col-span-5">
            <div className="font-serif text-xl text-white mb-4">
              {tc("companyShort")} <span className="font-sans text-base text-brand-300">{tc("companySuffix")}</span>
            </div>
            <p className="text-sm text-ink-300/80 leading-relaxed mb-6 max-w-md">
              {t("tagline")}
            </p>

            <div className="flex flex-col gap-4 text-sm">
              <a href={`tel:${tc("phone").replace(/\s+/g, "")}`} className="flex items-start gap-3 hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-brand-300 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{tc("phone")}</span>
              </a>
              <a href={`mailto:${tc("email")}`} className="flex items-start gap-3 hover:text-white transition-colors">
                <Mail className="w-4 h-4 text-brand-300 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{tc("email")}</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-300 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">
                  {tc("addressLine1")}<br />
                  {tc("addressLine2")}<br />
                  {tc("addressLine3")}
                </span>
              </div>
            </div>
          </div>

          <div className="md:col-span-6 lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 pt-2">
            {linkCols.map((col) => (
              <div key={col.h}>
                <h5 className="text-white font-sans font-medium mb-5 uppercase tracking-[0.2em] text-xs">{col.h}</h5>
                <ul className="flex flex-col gap-3 text-sm">
                  {col.items.map((it) => (
                    <li key={it.href}>
                      <Link href={it.href} className="hover:text-white transition-colors">{it.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h5 className="text-white font-sans font-medium mb-5 uppercase tracking-[0.2em] text-xs">{t("practice")}</h5>
              <ul className="flex flex-col gap-3 text-sm text-ink-300/80">
                <li>{t("practiceItems.s4hana")}</li>
                <li>{t("practiceItems.architecture")}</li>
                <li>{t("practiceItems.abap")}</li>
                <li>{t("practiceItems.btp")}</li>
                <li><Link href="/case-studies" className="hover:text-white transition-colors">{t("links.caseStudies")}</Link></li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h5 className="text-white font-sans font-medium mb-5 uppercase tracking-[0.2em] text-xs">{t("legal")}</h5>
              <ul className="flex flex-col gap-3 text-sm">
                <li><Link href="/privacy" className="hover:text-white transition-colors">{t("links.privacy")}</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">{t("links.terms")}</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-ink-300/40 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-medium text-ink-300/70">
          <div className="flex flex-wrap items-center justify-center gap-x-1 gap-y-1 text-center sm:text-left">
            <span>&copy; {new Date().getFullYear()} {t("copyright").replace(/\.$/, "")}</span>
            <span aria-hidden="true" className="mx-2 text-ink-300">·</span>
            <span>{tc("companyLegal")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
