import { contact } from "@/data/bioenergy";

export const assistantActionIds = ["projects", "about", "contact", "whatsapp", "evaluate"] as const;

export type AssistantActionId = (typeof assistantActionIds)[number];

export type AssistantAction =
  | { id: AssistantActionId; type: "internal"; href: "/projects" | "/about" | "/contact" }
  | { id: "whatsapp"; type: "external"; href: typeof contact.whatsapp }
  | { id: "evaluate"; type: "mode" };

const registry: Record<AssistantActionId, AssistantAction> = {
  projects: { id: "projects", type: "internal", href: "/projects" },
  about: { id: "about", type: "internal", href: "/about" },
  contact: { id: "contact", type: "internal", href: "/contact" },
  whatsapp: { id: "whatsapp", type: "external", href: contact.whatsapp },
  evaluate: { id: "evaluate", type: "mode" },
};

export function isAssistantActionId(value: string): value is AssistantActionId {
  return Object.hasOwn(registry, value);
}

export function resolveAction(id: string): AssistantAction | null {
  return isAssistantActionId(id) ? registry[id] : null;
}

export function allowActions(ids: readonly string[]): AssistantActionId[] {
  return ids.filter(isAssistantActionId);
}
