import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PublicSite } from "@/components/layout/public-site";
import { SiteHeader } from "@/components/layout/site-header";
import { projects } from "@/data/bioenergy";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: projects.find((item) => item.slug === slug)?.name };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <PublicSite>
      <section className="hero">
        <Image className="hero-media" fill src={project.image} alt={project.alt} sizes="100vw" preload />
        <SiteHeader active="/projects" />
        <div className="shell hero-content"><p className="eyebrow">{project.sector}</p><h1>{project.name}</h1><p>{project.location}</p></div>
      </section>
      <section className="band">
        <div className="shell detail-content">
          <p>{project.description}</p>
          <div className="project-metrics"><span>{project.power}</span><span>{project.panels}</span><span>{project.storage}</span></div>
          <Link className="text-link" href="/projects">← Ver todos los proyectos</Link>
        </div>
      </section>
    </PublicSite>
  );
}
