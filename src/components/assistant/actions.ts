import { projects } from "@/data/bioenergy";
import { whatsappHref } from "@/lib/whatsapp";

export const assistantActionIds = [
  "VIEW_PROJECTS",
  "VIEW_PROJECT",
  "ABOUT_US",
  "VIEW_SOLUTIONS",
  "CONTACT",
  "WHATSAPP",
  "START_EVALUATION",
] as const;

export type AssistantActionId = (typeof assistantActionIds)[number];

export type AssistantAction =
  | { id: "VIEW_PROJECTS" }
  | { id: "VIEW_PROJECT"; slug: string }
  | { id: "ABOUT_US" }
  | { id: "VIEW_SOLUTIONS" }
  | { id: "CONTACT" }
  | { id: "WHATSAPP" }
  | { id: "START_EVALUATION" };

const projectSlugs = new Set(projects.map((project) => project.slug));

export function isProjectSlug(value: string) {
  return projectSlugs.has(value);
}

export function projectName(slug: string) {
  return projects.find((project) => project.slug === slug)?.name;
}

const simpleIds = new Set<AssistantActionId>([
  "VIEW_PROJECTS",
  "ABOUT_US",
  "VIEW_SOLUTIONS",
  "CONTACT",
  "WHATSAPP",
  "START_EVALUATION",
]);

export function parseAssistantActions(value: unknown): AssistantAction[] {
  if (!Array.isArray(value)) return [];
  const actions: AssistantAction[] = [];
  const seen = new Set<string>();
  for (const item of value) {
    const id = typeof item === "string"
      ? item
      : item && typeof item === "object" && "id" in item && typeof item.id === "string"
        ? item.id
        : "";
    if (id === "VIEW_PROJECT") {
      const slug = item && typeof item === "object" && "slug" in item && typeof item.slug === "string" ? item.slug : "";
      if (!isProjectSlug(slug) || seen.has(`VIEW_PROJECT:${slug}`)) continue;
      seen.add(`VIEW_PROJECT:${slug}`);
      actions.push({ id: "VIEW_PROJECT", slug });
      continue;
    }
    if (!simpleIds.has(id as AssistantActionId) || seen.has(id)) continue;
    seen.add(id);
    actions.push({ id: id as Exclude<AssistantActionId, "VIEW_PROJECT"> });
  }
  return actions.slice(0, 3);
}

export type ResolvedAssistantAction =
  | { type: "internal"; href: "/projects" | "/about" | "/contact" | "/" | `/projects/${string}`; label: "viewProjects" | "viewProject" | "about" | "solutions" | "contact"; name?: string }
  | { type: "external"; href: string; label: "whatsapp" }
  | { type: "mode"; label: "evaluate" };

export function resolveAction(action: AssistantAction, locale: string): ResolvedAssistantAction | null {
  switch (action.id) {
    case "VIEW_PROJECTS":
      return { type: "internal", href: "/projects", label: "viewProjects" };
    case "VIEW_PROJECT": {
      if (!isProjectSlug(action.slug)) return null;
      return { type: "internal", href: `/projects/${action.slug}`, label: "viewProject", name: projectName(action.slug) };
    }
    case "ABOUT_US":
      return { type: "internal", href: "/about", label: "about" };
    case "VIEW_SOLUTIONS":
      return { type: "internal", href: "/", label: "solutions" };
    case "CONTACT":
      return { type: "internal", href: "/contact", label: "contact" };
    case "WHATSAPP":
      return { type: "external", href: whatsappHref(locale), label: "whatsapp" };
    case "START_EVALUATION":
      return { type: "mode", label: "evaluate" };
    default:
      return null;
  }
}
