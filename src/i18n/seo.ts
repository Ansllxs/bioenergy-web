import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { routing, type Locale } from "./routing";

export function localeOf(value: string): Locale {
  return hasLocale(routing.locales, value) ? value : routing.defaultLocale;
}

export function localizedMetadata(locale: Locale, path: string, title: string, description: string, absolute = false): Metadata {
  const suffix = path === "/" ? "" : path;
  const canonical = locale === routing.defaultLocale ? path : `/en${suffix}`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: {
      canonical,
      languages: {
        es: path,
        en: `/en${suffix}`,
        "x-default": path,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Bioenergy",
      type: "website",
      locale: locale === "en" ? "en_US" : "es_CR",
      alternateLocale: locale === "en" ? ["es_CR"] : ["en_US"],
    },
  };
}
