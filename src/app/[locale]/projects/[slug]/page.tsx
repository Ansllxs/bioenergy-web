import { AnimatedNumber } from "@/components/animations/animated-number";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, MapPin } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { PublicSite } from "@/components/layout/public-site";
import { SiteHeader } from "@/components/layout/site-header";
import { ProjectVideo } from "@/components/projects/project-video";
import { projects } from "@/data/bioenergy";
import { localizedProjects, type SectorId } from "@/i18n/localize";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { localeOf, localizedMetadata } from "@/i18n/seo";
import { JsonLd, breadcrumbGraph } from "@/i18n/structured-data";
import "../projects.css";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => projects.map(({ slug }) => ({ locale, slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: requested, slug } = await params;
  const locale = localeOf(requested);
  const sectors = await getTranslations({ locale, namespace: "sectors" });
  const project = localizedProjects(locale, (id: SectorId) => sectors(id)).find((item) => item.slug === slug);
  if (!project) return {};
  const title = locale === "en" ? `${project.name} in ${project.location}` : `${project.name} en ${project.location}`;
  return localizedMetadata(locale, `/projects/${slug}`, title, project.description, { image: project.image, imageAlt: project.alt });
}

export default async function ProjectPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: requested, slug } = await params;
  const locale = localeOf(requested);
  setRequestLocale(locale);
  const t = await getTranslations("projects");
  const nav = await getTranslations("nav");
  const sectors = await getTranslations("sectors");
  const project = localizedProjects(locale, (id: SectorId) => sectors(id)).find((item) => item.slug === slug);
  if (!project) notFound();

  const metrics = [
    { label: t("power"), value: project.power },
    { label: t("modules"), value: project.panels },
    { label: t("storage"), value: project.storage },
  ].filter((item): item is { label: string; value: string } => item.value !== undefined);

  return (
    <PublicSite>
      <JsonLd data={breadcrumbGraph(locale, [
        { name: nav("home"), path: "/" },
        { name: nav("projects"), path: "/projects" },
        { name: project.name, path: `/projects/${project.slug}` },
      ])} />
      <div className="hero-stage">
      <section className="hero project-detail-hero">
        <Image className="hero-media" fill src={project.image} alt={project.alt} sizes="100vw" preload />
        <SiteHeader active="/projects" />
        <div className="shell hero-content">
          <Link className="project-back" href="/projects"><ArrowLeft size={17} /> {t("back")}</Link>
          <p className="eyebrow">{project.sector}</p>
          <h1 className="hero-title"><span className="title-line">{project.name}</span></h1>
          <p className="project-location"><MapPin size={19} aria-hidden="true" />{project.location}</p>
        </div>
      </section>
      </div>

      <section className="band">
        <div className="shell">
          <ScrollReveal className="project-detail-intro">
            <div className="section-heading"><p className="eyebrow">{t("theProject")}</p><h2>{project.description}</h2></div>
            <p>{project.details}</p>
          </ScrollReveal>
          <ScrollReveal>
            <dl className="project-stat-grid">
              {metrics.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd><AnimatedNumber value={value} /></dd></div>)}
            </dl>
          </ScrollReveal>
          <ScrollReveal className="project-equipment">
            <h2>{t("equipment")}</h2>
            <dl>{project.equipment.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          </ScrollReveal>
        </div>
      </section>

      <section className="band band-dark">
        <div className="shell">
          <ScrollReveal className="section-heading project-gallery-title">
            <p className="eyebrow">{t("galleryEyebrow")}</p>
            <h2>{t("galleryTitle")} <em>{t("galleryEmphasis")}</em></h2>
          </ScrollReveal>
          <div className="project-gallery">
            {project.media.map((item) => (
              <ScrollReveal key={item.src} className={item.kind === "video" ? "gallery-clip" : undefined}>
                <figure>
                  {item.kind === "video" ? (
                    <ProjectVideo src={item.src} poster={item.poster} title={item.caption} />
                  ) : (
                    <a className="gallery-photo" href={item.src} aria-label={t("enlarge", { name: project.name, caption: item.caption })} target="_blank" rel="noreferrer">
                      <Image src={item.src} alt={item.caption} fill sizes="(max-width: 760px) 100vw, 46vw" />
                    </a>
                  )}
                  <figcaption>{item.caption}</figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </div>
          <Link className="text-link" href="/projects"><ArrowLeft size={17} /> {t("allProjects")}</Link>
        </div>
      </section>
    </PublicSite>
  );
}
