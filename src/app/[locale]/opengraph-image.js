import { getTranslations } from "next-intl/server";
import { renderOg } from "../../lib/og";
import { routing } from "../../i18n/routing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Growth Link Tech Solutions";

export function generateImageMetadata() {
  return routing.locales.map((locale) => ({ id: locale, alt, size, contentType }));
}

export default async function Image({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home.hero" });
  return renderOg({ title: t("title") });
}
