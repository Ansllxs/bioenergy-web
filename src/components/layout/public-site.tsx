import type { ReactNode } from "react";
import { ProjectAssistant } from "@/components/assistant/project-assistant";
import { SiteFooter } from "@/components/layout/site-footer";

export function PublicSite({ children }: { children: ReactNode }) {
  return <><main>{children}</main><SiteFooter /><ProjectAssistant /></>;
}
