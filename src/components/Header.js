"use client";

import React, { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "../i18n/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "../lib/cn";
import LocaleSwitcher from "./LocaleSwitcher";
import MobileNav from "./MobileNav";

const NAV = [
  { href: "/about", key: "about" },
  { href: "/leadership", key: "leadership" },
  { href: "/career", key: "careers" },
  { href: "/case-studies", key: "caseStudies" },
  { href: "/contact", key: "contact" },
];

const CAL_URL = "https://cal.com/growthlinktech";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const t = useTranslations("nav");
  const tc = useTranslations("common");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "backdrop-blur-md bg-surface/80 border-b border-ink-300/40 shadow-sm"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="container mx-auto h-16 md:h-20 px-4 md:px-6 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 rounded-sm"
          aria-label={t("homeAria")}
        >
          <div
            className="w-9 h-9 flex items-center justify-center rounded-sm bg-brand-700 text-white text-xs font-semibold tracking-wide"
            aria-hidden="true"
          >
            GL
          </div>
          <div className="font-serif text-lg md:text-xl text-brand-700 leading-tight truncate">
            {tc("companyShort")}
            <span className="hidden sm:inline text-ink-700 font-sans text-base font-normal">
              {" "}
              {tc("companySuffix")}
            </span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-6">
          <nav
            aria-label={t("main")}
            className="flex gap-7 text-sm font-medium text-ink-700"
          >
            {NAV.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-1 transition-colors hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 rounded-sm",
                  isActive(link.href) && "text-brand-700"
                )}
              >
                {t(link.key)}
                {isActive(link.href) && (
                  <span
                    className="absolute -bottom-1 left-0 right-0 h-px bg-accent-400"
                    aria-hidden="true"
                  />
                )}
              </Link>
            ))}
          </nav>
          <LocaleSwitcher className="ml-8" />
          <a
            href={CAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-700 hover:bg-brand-600 text-white px-5 py-2.5 text-sm font-medium transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
          >
            {t("bookCall")}
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden flex items-center justify-center w-11 h-11 rounded-md text-ink-700 hover:text-brand-700 hover:bg-brand-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? tc("menuClose") : tc("menuOpen")}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
