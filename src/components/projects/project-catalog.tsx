"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { AnimatedNumber } from "@/components/animations/animated-number";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { ProjectVideo } from "@/components/projects/project-video";
import type { Project } from "@/data/bioenergy";

export function ProjectCatalog({ projects }: { projects: Project[] }) {
  const [sector, setSector] = useState("Todos");
  const sectors = ["Todos", ...new Set(projects.map((project) => project.sector))];
  const filtered = sector === "Todos" ? projects : projects.filter((project) => project.sector === sector);

  return (
    <>
      <div className="project-filters" role="group" aria-label="Filtrar por sector">
        {sectors.map((option) => (
          <button type="button" aria-pressed={sector === option} key={option} onClick={() => setSector(option)}>{option}</button>
        ))}
      </div>
      <p className="project-count" role="status">{filtered.length} {filtered.length === 1 ? "proyecto" : "proyectos"}</p>
      <div className="project-list">
        {filtered.map(({ slug, name, location, description, sector, power, panels, storage, image, alt, media }) => {
          const clip = media.find((item) => item.kind === "video");
          const href = `/projects/${slug}`;
          return (
            <ScrollReveal key={slug}>
              <article className="project-card">
                {clip ? (
                  <div className="project-picture"><ProjectVideo src={clip.src} poster={clip.poster} title={`video de ${name}`} /></div>
                ) : (
                  <Link className="project-picture" href={href} aria-label={`Ver ${name}`}>
                    <Image src={image} fill alt={alt} sizes="(max-width: 760px) 100vw, 46vw" />
                  </Link>
                )}
                <div className="project-summary">
                  <p className="eyebrow">{sector}</p>
                  <h2>{name}</h2>
                  <p className="project-location"><MapPin size={17} aria-hidden="true" />{location}</p>
                  <p className="project-description">{description}</p>
                  <div className="project-metrics">
                    {[power, panels, storage].filter((metric) => metric !== undefined).map((metric) => <AnimatedNumber key={metric} value={metric} />)}
                  </div>
                  <Link className="text-link" href={href}>Ver proyecto <ArrowRight size={17} /></Link>
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </>
  );
}
