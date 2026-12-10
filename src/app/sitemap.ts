import type { MetadataRoute } from "next";
import { projects } from "@/data/bioenergy";
import { absoluteUrl, siteIndexable } from "@/i18n/site";
import { routing, type Locale } from "@/i18n/routing";

const paths = ["/", "/projects", "/about", "/contact", "/privacy", ...projects.map(({ slug }) => `/projects/${slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteIndexable()) return [];
  return paths.flatMap((path) => routing.locales.map((locale) => ({
    url: absoluteUrl(locale, path),
    alternates: {
      languages: {
        es: absoluteUrl("es" satisfies Locale, path),
        en: absoluteUrl("en" satisfies Locale, path),
        "x-default": absoluteUrl("es", path),
      },
    },
  })));
}
