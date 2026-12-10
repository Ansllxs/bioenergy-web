import { AnimatedNumber } from "@/components/animations/animated-number";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, MapPin } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { PublicSite } from "@/components/layout/public-site";
import { SiteHeader } from "@/components/layout/site-header";
import { ProjectVideo } from "@/components/projects/project-video";
import { projects } from "@/data/bioenergy";
import "../projects.css";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return { title: project?.name, description: project?.description };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const metrics = [
    { label: "Potencia fotovoltaica", value: project.power },
    { label: "Módulos solares", value: project.panels },
    { label: "Almacenamiento", value: project.storage },
  ].filter((item): item is { label: string; value: string } => item.value !== undefined);

  return (
    <PublicSite>
      <div className="hero-stage">
      <section className="hero project-detail-hero">
        <Image className="hero-media" fill src={project.image} alt={project.alt} sizes="100vw" preload />
        <SiteHeader active="/projects" />
        <div className="shell hero-content">
          <Link className="project-back" href="/projects"><ArrowLeft size={17} /> Casos de éxito</Link>
          <p className="eyebrow">{project.sector}</p>
          <h1 className="hero-title"><span className="title-line">{project.name}</span></h1>
          <p className="project-location"><MapPin size={19} aria-hidden="true" />{project.location}</p>
        </div>
      </section>
      </div>

      <section className="band">
        <div className="shell">
          <ScrollReveal className="project-detail-intro">
            <div className="section-heading"><p className="eyebrow">El proyecto</p><h2>{project.description}</h2></div>
            <p>{project.details}</p>
          </ScrollReveal>
          <ScrollReveal>
            <dl className="project-stat-grid">
              {metrics.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd><AnimatedNumber value={value} /></dd></div>)}
            </dl>
          </ScrollReveal>
          <ScrollReveal className="project-equipment">
            <h2>Equipos y configuración</h2>
            <dl>{project.equipment.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          </ScrollReveal>
        </div>
      </section>

      <section className="band band-dark">
        <div className="shell">
          <ScrollReveal className="section-heading project-gallery-title">
            <p className="eyebrow">Instalación Bioenergy</p>
            <h2>Galería del <em>proyecto.</em></h2>
          </ScrollReveal>
          <div className="project-gallery">
            {project.media.map((item) => (
              <ScrollReveal key={item.src} className={item.kind === "video" ? "gallery-clip" : undefined}>
                <figure>
                  {item.kind === "video" ? (
                    <ProjectVideo src={item.src} poster={item.poster} title={item.caption} />
                  ) : (
                    <a className="gallery-photo" href={item.src} aria-label={`Ampliar imagen de ${project.name} — ${item.caption}`} target="_blank" rel="noreferrer">
                      <Image src={item.src} alt={item.caption} fill sizes="(max-width: 760px) 100vw, 46vw" />
                    </a>
                  )}
                  <figcaption>{item.caption}</figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </div>
          <Link className="text-link" href="/projects"><ArrowLeft size={17} /> Ver todos los proyectos</Link>
        </div>
      </section>
    </PublicSite>
  );
}
