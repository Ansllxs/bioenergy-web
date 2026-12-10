import type { Metadata } from "next";
import { absoluteUrl, siteIndexable, siteUrl } from "./site";
import type { Locale } from "./routing";

const SHARE_IMAGE = "/images/equipo-bioenergy.webp";

export function localeOf(value: string): Locale {
  return value === "en" ? "en" : "es";
}

export function localizedMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
  options?: { absolute?: boolean; image?: string; imageAlt?: string },
): Metadata {
  const site = siteUrl();
  const canonical = absoluteUrl(locale, path);
  const image = options?.image || SHARE_IMAGE;
  const imageAlt = options?.imageAlt || "Bioenergy";
  const indexable = siteIndexable();
  return {
    metadataBase: new URL(site),
    title: options?.absolute ? { absolute: title } : title,
    description,
    robots: indexable ? { index: true, follow: true } : { index: false, follow: false, nocache: true },
    alternates: {
      canonical,
      languages: {
        es: absoluteUrl("es", path),
        en: absoluteUrl("en", path),
        "x-default": absoluteUrl("es", path),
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
      images: image === SHARE_IMAGE
        ? [{ url: image, width: 1720, height: 1146, alt: imageAlt }]
        : [{ url: image, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
