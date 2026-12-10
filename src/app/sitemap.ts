import type { MetadataRoute } from "next";
import { projects } from "@/data/bioenergy";
import { routing } from "@/i18n/routing";

const site = "https://www.bioenergysol.com";
const paths = ["/", "/projects", "/about", "/contact", "/privacy", ...projects.map(({ slug }) => `/projects/${slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) => {
    const suffix = path === "/" ? "" : path;
    const languages = {
      es: `${site}${path}`,
      en: `${site}/en${suffix}`,
    };
    return routing.locales.map((locale) => ({
      url: locale === "es" ? languages.es : languages.en,
      alternates: { languages: { ...languages, "x-default": languages.es } },
    }));
  });
}
