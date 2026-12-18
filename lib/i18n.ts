import fr from "./dict/fr";
import en from "./dict/en";

export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export const localeNames: Record<Locale, string> = { fr: "Français", en: "English" };

export type Dict = typeof fr;
const dicts: Record<Locale, Dict> = { fr, en };

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
export const getDict = (l: string): Dict => dicts[isLocale(l) ? l : defaultLocale];

/** Build a localized href: href("fr", "/pricing") -> "/fr/pricing" */
export const href = (l: Locale, path = "") => `/${l}${path === "/" ? "" : path}`;
