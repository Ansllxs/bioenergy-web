"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowRight, MapPin } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { AnimatedNumber } from "@/components/animations/animated-number";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { ProjectVideo } from "@/components/projects/project-video";
import type { Project } from "@/data/bioenergy";

export function ProjectCatalog({ projects }: { projects: Project[] }) {
  const t = useTranslations("projects");
  const [sector, setSector] = useState("all");
  const sectors = ["all", ...new Set(projects.map((project) => project.sector))];
  const filtered = sector === "all" ? projects : projects.filter((project) => project.sector === sector);

  return (
    <>
      <div className="project-filters" role="group" aria-label={t("filter")}>
        {sectors.map((option) => (
          <button type="button" aria-pressed={sector === option} key={option} onClick={() => setSector(option)}>{option === "all" ? t("all") : option}</button>
        ))}
      </div>
      <p className="project-count" role="status">{t("count", { count: filtered.length })}</p>
      {filtered.length === 0 && <p className="project-count">{t("empty")}</p>}
      <div className="project-list">
        {filtered.map(({ slug, name, location, description, sector, power, panels, storage, image, alt, media }) => {
          const clip = media.find((item) => item.kind === "video");
          const href = `/projects/${slug}`;
          return (
            <ScrollReveal key={slug}>
              <article className="project-card">
                {clip ? (
                  <div className="project-picture"><ProjectVideo src={clip.src} poster={clip.poster} title={t("videoOf", { name })} /></div>
                ) : (
                  <Link className="project-picture" href={href} aria-label={t("viewNamed", { name })}>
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
                  <Link className="text-link" href={href}>{t("view")} <ArrowRight size={17} /></Link>
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </>
  );
}
