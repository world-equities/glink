import React from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "../../i18n/navigation";

export default async function NotFound() {
  // No locale param available here in catch-all not-found; default messages used.
  const t = await getTranslations("notFound");
  const tc = await getTranslations("common");

  return (
    <section className="min-h-[70vh] flex items-center bg-gradient-to-b from-brand-900 via-brand-800 to-brand-900 text-white">
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <div className="text-xs uppercase tracking-[0.2em] text-brand-300 font-medium mb-4">{t("code")}</div>
        <h1 className="font-serif text-5xl md:text-7xl tracking-tight leading-[1.05] text-white mb-6">
          {t("title")}
        </h1>
        <p className="text-brand-100/90 mb-8 leading-relaxed">{t("body")}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className="bg-brand-700 hover:bg-brand-600 text-white px-6 py-3 text-sm font-medium transition-colors rounded-md border border-brand-500/40">
            {tc("backToHome")}
          </Link>
          <Link href="/contact" className="bg-white/5 hover:bg-white/10 text-white border border-white/15 px-6 py-3 text-sm font-medium transition-colors rounded-md">
            {tc("contactUs")}
          </Link>
        </div>
      </div>
    </section>
  );
}
