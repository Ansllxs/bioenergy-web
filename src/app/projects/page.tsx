import type { Metadata } from "next";
import Image from "next/image";
import { PublicSite } from "@/components/layout/public-site";
import { SiteHeader } from "@/components/layout/site-header";
import { ProjectCatalog } from "@/components/projects/project-catalog";
import { projects } from "@/data/bioenergy";
import "./projects.css";

export const metadata: Metadata = {
  title: "Casos de éxito",
  description: "Proyectos solares y de almacenamiento realizados por Bioenergy en Costa Rica.",
};

export default function ProjectsPage() {
  return (
    <PublicSite>
      <div className="hero-stage">
        <section className="hero project-hero">
          <Image className="hero-media" fill src="/images/casa-atenas.webp" alt="" sizes="100vw" preload />
          <SiteHeader active="/projects" />
          <div className="shell hero-content">
            <p className="eyebrow">Proyectos realizados</p>
            <h1 className="hero-title">
              <span className="title-line">Casos de éxito</span>
              <span className="title-line">que generan</span>
              <em className="title-line">impacto real.</em>
            </h1>
            <p>Explorá los proyectos del portafolio de Bioenergy y conocé las soluciones que instalamos en distintas zonas de Costa Rica.</p>
          </div>
        </section>
      </div>
      <section className="band project-catalog-band" aria-label="Catálogo de proyectos">
        <div className="shell"><ProjectCatalog projects={projects} /></div>
      </section>
    </PublicSite>
  );
}
