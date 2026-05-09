import "../globals.css";
import { Inter, Fraunces } from "next/font/google";
import { Toaster } from "sonner";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { routing } from "../../i18n/routing";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500"],
  display: "swap",
});

const SITE_URL = "https://growthlinktech.com";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.home" });
  const tc = await getTranslations({ locale, namespace: "common" });
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t("title"),
      template: `%s | ${tc("companyName")}`,
    },
    description: t("description"),
    openGraph: {
      type: "website",
      siteName: tc("companyName"),
      images: ["/og/home.png"],
      locale,
    },
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true },
    alternates: {
      canonical: locale === routing.defaultLocale ? "/" : `/${locale}`,
      languages: {
        en: "/",
        de: "/de",
        "x-default": "/",
      },
    },
  };
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  const tc = await getTranslations({ locale, namespace: "common" });

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: tc("companyName"),
    legalName: "Glink TechSol Pvt Ltd",
    url: SITE_URL,
    logo: `${SITE_URL}/og/home.png`,
    email: tc("email"),
    telephone: tc("phone"),
    address: {
      "@type": "PostalAddress",
      streetAddress: tc("addressLine1"),
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600119",
      addressCountry: "IN",
    },
  };

  return (
    <html lang={locale} className={`${inter.variable} ${fraunces.variable} antialiased`}>
      <head>
        <noscript>
          <style>{`[data-animate]{opacity:1 !important;transform:none !important;}`}</style>
        </noscript>
      </head>
      <body className="min-h-screen bg-surface text-ink-900 flex flex-col font-sans">
        <NextIntlClientProvider>
          <a href="#main" className="skip-link">{tc("skipToContent")}</a>
          <Header />
          <main id="main" className="flex-1 flex flex-col">
            {children}
          </main>
          <Footer />
          <Toaster position="top-right" richColors closeButton />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
          />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
