"use client";

import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "../i18n/navigation";
import { useLockBodyScroll } from "../hooks/useLockBodyScroll";
import LocaleSwitcher from "./LocaleSwitcher";
import { cn } from "../lib/cn";

const NAV = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/leadership", key: "leadership" },
  { href: "/career", key: "careers" },
  { href: "/case-studies", key: "caseStudies" },
  { href: "/contact", key: "contact" },
];

const CAL_URL = "https://cal.com/growthlinktech";

/**
 * MobileNav — drawer rendered into document.body via Portal so the
 * sticky/blurred header's stacking context never traps it.
 *
 * Closes on: Escape, backdrop tap, link click, route change.
 */
export default function MobileNav({ open, onClose }) {
  const t = useTranslations("nav");
  const tc = useTranslations("common");
  const pathname = usePathname();
  const reduced = useReducedMotion();

  useLockBodyScroll(open);

  // Close on route change.
  useEffect(() => {
    if (open) onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Close on Escape.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Avoid SSR mismatches: only render portal client-side.
  if (typeof document === "undefined") return null;

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const slide = reduced
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.15 } }
    : {
        initial: { x: "100%" },
        animate: { x: 0 },
        exit: { x: "100%" },
        transition: { duration: 0.25, ease: [0.32, 0.72, 0, 1] },
      };

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[60] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t("mobile")}
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label={tc("menuClose")}
            onClick={onClose}
            className="absolute inset-0 bg-ink-900/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />

          {/* Drawer panel */}
          <motion.div
            className="absolute right-0 top-0 h-full w-[min(88%,360px)] bg-surface shadow-2xl border-l border-ink-300/40 flex flex-col"
            {...slide}
          >
            <div className="flex items-center justify-between px-5 h-16 border-b border-ink-300/40">
              <span className="font-serif text-lg text-brand-700">
                {tc("companyShort")}
              </span>
              <LocaleSwitcher />
            </div>

            <nav
              aria-label={t("mobile")}
              className="flex flex-col p-4 gap-1 overflow-y-auto flex-1"
            >
              {NAV.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className={cn(
                    "min-h-[44px] flex items-center text-base font-medium py-3 px-4 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2",
                    isActive(link.href)
                      ? "text-brand-700 bg-brand-50"
                      : "text-ink-700 hover:text-brand-700 hover:bg-brand-50"
                  )}
                >
                  {t(link.key)}
                </Link>
              ))}
            </nav>

            <div className="p-4 border-t border-ink-300/40">
              <a
                href={CAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="block text-center bg-brand-700 hover:bg-brand-600 text-white px-6 py-4 text-base font-medium transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                {t("bookCall")}
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
