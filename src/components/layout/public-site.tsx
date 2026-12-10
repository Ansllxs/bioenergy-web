import type { ReactNode } from "react";
import { ProjectAssistant } from "@/components/assistant/project-assistant";
import { PageTransition } from "@/components/animations/page-transition";
import { SiteFooter } from "@/components/layout/site-footer";

export function PublicSite({ children, showAssistantLauncher = true }: { children: ReactNode; showAssistantLauncher?: boolean }) {
  return (
    <>
      <PageTransition>
        <main>{children}</main>
        <SiteFooter />
      </PageTransition>
      <ProjectAssistant showLauncher={showAssistantLauncher} />
    </>
  );
}
