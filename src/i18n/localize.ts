import { projects, type Project } from "@/data/bioenergy";
import { englishProjects } from "./project-copy";
import type { Locale } from "./routing";

const sectorIds = ["commercial", "residential", "industrial", "productive", "health", "institutional", "agroindustrial"] as const;

export type SectorId = (typeof sectorIds)[number];

export function isSectorId(value: string): value is SectorId {
  return (sectorIds as readonly string[]).includes(value);
}

export function localizedProjects(locale: Locale, sectorLabel: (id: SectorId) => string): Project[] {
  return projects.map((project) => {
    const sector = isSectorId(project.sector) ? sectorLabel(project.sector) : project.sector;
    if (locale === "es") return { ...project, sector };
    const copy = englishProjects[project.slug];
    if (!copy) return { ...project, sector };
    return {
      ...project,
      sector,
      panels: copy.panels ?? project.panels,
      description: copy.description,
      details: copy.details,
      equipment: copy.equipment,
      alt: copy.alt,
      media: project.media.map((item, index) => ({ ...item, caption: copy.captions[index] ?? item.caption })),
    };
  });
}
