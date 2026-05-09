import { getTranslations } from "next-intl/server";
import { renderOg } from "../../../lib/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Careers — Growth Link Tech Solutions";

export default async function Image({ params }) {
  const { locale } = await params;
  const tNav = await getTranslations({ locale, namespace: "nav" });
  const tHero = await getTranslations({ locale, namespace: "careers.hero" });
  return renderOg({ eyebrow: tNav("careers"), title: tHero("title") });
}
