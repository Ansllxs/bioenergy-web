import type { ReactNode } from "react";
import { ProjectAssistant } from "@/components/assistant/project-assistant";
import { SiteFooter } from "@/components/layout/site-footer";

export function PublicSite({ children, showAssistantLauncher = true }: { children: ReactNode; showAssistantLauncher?: boolean }) {
  return <><main>{children}</main><SiteFooter /><ProjectAssistant showLauncher={showAssistantLauncher} /></>;
}
