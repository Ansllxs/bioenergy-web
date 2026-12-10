import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PublicSite } from "@/components/layout/public-site";
import { SiteHeader } from "@/components/layout/site-header";
import { ProjectCatalog } from "@/components/projects/project-catalog";
import { localizedProjects, type SectorId } from "@/i18n/localize";
import { localeOf, localizedMetadata } from "@/i18n/seo";
import { JsonLd, breadcrumbGraph } from "@/i18n/structured-data";
import "./projects.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: requested } = await params;
  const locale = localeOf(requested);
  const t = await getTranslations({ locale, namespace: "meta" });
  return localizedMetadata(locale, "/projects", t("projectsTitle"), t("projectsDescription"));
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: requested } = await params;
  const locale = localeOf(requested);
  setRequestLocale(locale);
  const t = await getTranslations("projects");
  const nav = await getTranslations("nav");
  const sectors = await getTranslations("sectors");
  const catalog = localizedProjects(locale, (id: SectorId) => sectors(id));

  return (
    <PublicSite>
      <JsonLd data={breadcrumbGraph(locale, [{ name: nav("home"), path: "/" }, { name: nav("projects"), path: "/projects" }])} />
      <div className="hero-stage">
        <section className="hero project-hero">
          <Image className="hero-media" fill src="/images/casa-atenas.webp" alt={catalog.find((item) => item.slug === "casa-atenas")?.alt ?? ""} sizes="100vw" preload />
          <SiteHeader active="/projects" />
          <div className="shell hero-content">
            <p className="eyebrow">{t("kicker")}</p>
            <h1 className="hero-title">
              <span className="title-line">{t("line1")}</span>
              <span className="title-line">{t("line2")}</span>
              <em className="title-line">{t("line3")}</em>
            </h1>
            <p>{t("intro")}</p>
          </div>
        </section>
      </div>
      <section className="band project-catalog-band" aria-label={t("catalog")}>
        <div className="shell"><ProjectCatalog projects={catalog} /></div>
      </section>
    </PublicSite>
  );
}
