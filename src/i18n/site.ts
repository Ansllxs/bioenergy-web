import type { Locale } from "./routing";

const DEFAULT_SITE = "https://www.bioenergysol.com";

export function siteUrl() {
  const configured = process.env.SITE_URL?.trim() || DEFAULT_SITE;
  try {
    return new URL(configured).origin;
  } catch {
    return DEFAULT_SITE;
  }
}

export function siteIndexable() {
  if (process.env.VERCEL_ENV === "preview") return false;
  return process.env.SITE_INDEXABLE === "true";
}

export function localizedPath(locale: Locale, path: string) {
  if (locale === "es") return path;
  return path === "/" ? "/en" : `/en${path}`;
}

export function absoluteUrl(locale: Locale, path: string) {
  return `${siteUrl()}${localizedPath(locale, path)}`;
}
