import { caseStudySlugs } from "./[locale]/case-studies/slugs";
import { routing } from "../i18n/routing";

const BASE = "https://growthlinktech.com";

const STATIC_PATHS = [
  "",
  "/about",
  "/leadership",
  "/career",
  "/case-studies",
  "/contact",
  "/privacy",
  "/terms",
];

function localizedUrl(locale, path) {
  if (locale === routing.defaultLocale) return `${BASE}${path === "" ? "/" : path}`;
  return `${BASE}/${locale}${path}`;
}

function alternates(path) {
  const languages = {};
  for (const l of routing.locales) languages[l] = localizedUrl(l, path);
  languages["x-default"] = localizedUrl(routing.defaultLocale, path);
  return { languages };
}

export default function sitemap() {
  const now = new Date();
  const entries = [];

  for (const locale of routing.locales) {
    for (const path of STATIC_PATHS) {
      entries.push({
        url: localizedUrl(locale, path),
        lastModified: now,
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.7,
        alternates: alternates(path),
      });
    }
    for (const slug of caseStudySlugs) {
      const path = `/case-studies/${slug}`;
      entries.push({
        url: localizedUrl(locale, path),
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.6,
        alternates: alternates(path),
      });
    }
  }

  return entries;
}
