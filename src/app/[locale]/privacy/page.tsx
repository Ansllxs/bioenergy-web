import { getTranslations, setRequestLocale } from "next-intl/server";
import { PublicSite } from "@/components/layout/public-site";
import { SiteHeader } from "@/components/layout/site-header";
import { localeOf, localizedMetadata } from "@/i18n/seo";
import { JsonLd, breadcrumbGraph } from "@/i18n/structured-data";
import styles from "./privacy.module.css";

type PrivacySection = {
  title: string;
  body: string[];
  href?: string;
  hrefLabel?: string;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: requested } = await params;
  const locale = localeOf(requested);
  const t = await getTranslations({ locale, namespace: "meta" });
  return localizedMetadata(locale, "/privacy", t("privacyTitle"), t("privacyDescription"));
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: requested } = await params;
  const locale = localeOf(requested);
  setRequestLocale(locale);
  const t = await getTranslations("privacyPage");
  const nav = await getTranslations("nav");
  const footer = await getTranslations("footer");
  const sections = t.raw("sections") as PrivacySection[];

  return (
    <PublicSite>
      <JsonLd data={breadcrumbGraph(locale, [{ name: nav("home"), path: "/" }, { name: footer("privacy"), path: "/privacy" }])} />
      <SiteHeader />
      <article className={`shell ${styles.page}`}>
        <p className="eyebrow">{t("kicker")}</p>
        <h1>{t("title")}</h1>
        <p>{t("intro")}</p>
        {sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.href && section.hrefLabel && (
              <p><a href={section.href} target="_blank" rel="noopener noreferrer">{section.hrefLabel}</a></p>
            )}
          </section>
        ))}
      </article>
    </PublicSite>
  );
}
