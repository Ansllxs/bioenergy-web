import { contact } from "@/data/bioenergy";
import { absoluteUrl, siteUrl } from "@/i18n/site";
import type { Locale } from "@/i18n/routing";

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replaceAll("<", "\\u003c") }}
    />
  );
}

function organization(site: string) {
  return {
    "@type": "Organization",
    name: "Bioenergy",
    url: site,
    foundingDate: "2017",
    telephone: "+50664605411",
    email: contact.email,
    logo: `${site}/logos/bioenergy.png`,
    image: `${site}/images/equipo-bioenergy.webp`,
    sameAs: [contact.instagram],
    areaServed: { "@type": "Country", name: "Costa Rica" },
    location: { "@type": "Place", name: contact.location },
  };
}

export function siteGraph() {
  const site = siteUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(site),
      {
        "@type": "WebSite",
        name: "Bioenergy",
        url: site,
        inLanguage: ["es-CR", "en"],
        publisher: { "@type": "Organization", name: "Bioenergy", url: site },
      },
    ],
  };
}

export function serviceGraph(names: string[], descriptions: string[]) {
  const site = siteUrl();
  return {
    "@context": "https://schema.org",
    "@graph": names.map((name, index) => ({
      "@type": "Service",
      name,
      description: descriptions[index],
      areaServed: "Costa Rica",
      provider: { "@type": "Organization", name: "Bioenergy", url: site },
    })),
  };
}

export function breadcrumbGraph(locale: Locale, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(locale, item.path),
    })),
  };
}
