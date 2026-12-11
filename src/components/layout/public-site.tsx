import type { ReactNode } from "react";
import { PageTransition } from "@/components/animations/page-transition";
import { SiteFooter } from "@/components/layout/site-footer";

export function PublicSite({ children, stackCover = false }: { children: ReactNode; stackCover?: boolean; showAssistantLauncher?: boolean }) {
  return (
    <PageTransition>
      <main>{children}</main>
      <SiteFooter stackCover={stackCover} />
    </PageTransition>
  );
}
