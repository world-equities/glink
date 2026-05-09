// Single source of truth for locale display labels.
// Add a new entry here and both the routing config (i18n/routing.js)
// and the LocaleSwitcher will pick it up automatically.
//
// Keep `code` in sync with routing.locales. The switcher renders
// a 2-up text toggle when LOCALES.length <= 2, otherwise a dropdown.
export const LOCALES = [
  { code: "en", label: "EN", name: "English" },
  { code: "de", label: "DE", name: "Deutsch" },
];

export const localeLabel = (code) =>
  LOCALES.find((l) => l.code === code)?.label ?? code.toUpperCase();
