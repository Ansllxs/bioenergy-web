import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { PublicSite } from "@/components/layout/public-site";
import { SiteHeader } from "@/components/layout/site-header";
import { projects } from "@/data/bioenergy";

export const metadata: Metadata = { title: "Casos de éxito" };

export default function ProjectsPage() {
  return (
    <PublicSite>
      <section className="hero">
        <Image className="hero-media" fill src="/images/casa-atenas.webp" alt="" sizes="100vw" preload />
        <SiteHeader active="/projects" />
        <div className="shell hero-content">
          <p className="eyebrow">Proyectos realizados</p>
          <h1>Casos de éxito<br />que generan<br /><em>impacto real.</em></h1>
          <p>Conocé algunos de los proyectos que hemos diseñado e implementado en distintas zonas del país.</p>
        </div>
      </section>
      <section className="band">
        <div className="shell project-list">
          {projects.map(({ slug, name, location, sector, power, panels, storage, image, alt }) => (
            <article className="project-card" key={slug}>
              <Link className="project-picture" href={`/projects/${slug}`} tabIndex={-1} aria-hidden="true"><Image src={image} fill alt={alt} sizes="(max-width: 760px) 100vw, 46vw" /></Link>
              <div className="project-summary">
                <p className="eyebrow">{sector}</p>
                <h2>{name}</h2>
                <p className="inline-flex items-center gap-2"><MapPin size={17} />{location}</p>
                <div className="project-metrics"><span>{power}</span><span>{panels}</span><span>{storage}</span></div>
                <Link className="text-link" href={`/projects/${slug}`}>Ver proyecto <ArrowRight size={17} /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PublicSite>
  );
}
