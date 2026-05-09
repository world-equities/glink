"use client";

import React from "react";
import { useLocale } from "next-intl";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { ChevronDown } from "lucide-react";
import { Link, usePathname, useRouter } from "../i18n/navigation";
import { LOCALES } from "../i18n/locales";
import { cn } from "../lib/cn";

function setLocaleCookie(locale) {
  if (typeof document === "undefined") return;
  const oneYear = 60 * 60 * 24 * 365;
  const secure =
    typeof window !== "undefined" && window.location.protocol === "https:"
      ? "; Secure"
      : "";
  document.cookie = `NEXT_LOCALE=${locale}; Max-Age=${oneYear}; Path=/; SameSite=Lax${secure}`;
}

const linkBase =
  "cursor-pointer text-sm font-medium tracking-wide uppercase transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2";
const activeCls =
  "text-brand-700 underline underline-offset-4 decoration-1 decoration-accent-400";
const inactiveCls =
  "text-ink-500 hover:text-brand-600 hover:underline hover:underline-offset-4 hover:decoration-accent-400";

/**
 * LocaleSwitcher
 * - Reads list from i18n/locales.js (single source of truth).
 * - Renders an EN│DE text toggle (real <Link> elements) when locales.length <= 2.
 * - Renders a Radix DropdownMenu when locales.length >= 3.
 *
 * Both labels are always real links so cursor & a11y semantics stay consistent.
 * Active label has aria-current="true" but is still a navigable link.
 */
export default function LocaleSwitcher({
  locales = LOCALES,
  current,
  className,
}) {
  const detected = useLocale();
  const active = current ?? detected;
  const pathname = usePathname();
  const router = useRouter();

  const onClick = (locale) => (e) => {
    e.preventDefault();
    setLocaleCookie(locale);
    if (locale !== active) router.replace(pathname, { locale });
  };

  if (locales.length <= 2) {
    return (
      <nav
        aria-label="Language"
        className={cn("flex items-center gap-2", className)}
      >
        {locales.map((l, i) => {
          const isActive = l.code === active;
          return (
            <React.Fragment key={l.code}>
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="h-3 w-px bg-ink-300/60"
                />
              )}
              <Link
                href={pathname}
                locale={l.code}
                onClick={onClick(l.code)}
                aria-current={isActive ? "true" : undefined}
                className={cn(linkBase, isActive ? activeCls : inactiveCls)}
              >
                {l.label}
              </Link>
            </React.Fragment>
          );
        })}
      </nav>
    );
  }

  // 3+ locales: dropdown
  const activeEntry = locales.find((l) => l.code === active) ?? locales[0];
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger
        aria-label="Language"
        className={cn(
          linkBase,
          "cursor-pointer inline-flex items-center gap-1 px-1 py-0.5 text-ink-700 hover:text-brand-700 data-[state=open]:text-brand-700",
          className
        )}
      >
        {activeEntry.label}
        <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-[70] min-w-[10rem] rounded-md border border-ink-300/40 bg-surface shadow-md py-1 outline-none"
        >
          {locales.map((l) => {
            const isActive = l.code === active;
            return (
              <DropdownMenu.Item
                key={l.code}
                onSelect={(e) => {
                  e.preventDefault();
                  setLocaleCookie(l.code);
                  if (!isActive) router.replace(pathname, { locale: l.code });
                }}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "px-3 py-2 text-sm cursor-pointer outline-none transition-colors hover:bg-brand-50 data-[highlighted]:bg-brand-50 flex items-center justify-between gap-3",
                  isActive
                    ? "text-brand-700 underline underline-offset-4 decoration-1 decoration-accent-400"
                    : "text-ink-700"
                )}
              >
                <span className="font-medium uppercase tracking-wide">
                  {l.label}
                </span>
                <span className="text-xs text-ink-500">{l.name}</span>
              </DropdownMenu.Item>
            );
          })}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
