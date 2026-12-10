import type { ReactNode } from "react";
import { PageTransition } from "@/components/animations/page-transition";
import { SiteFooter } from "@/components/layout/site-footer";

export function PublicSite({ children }: { children: ReactNode; showAssistantLauncher?: boolean }) {
  return (
    <PageTransition>
      <main>{children}</main>
      <SiteFooter />
    </PageTransition>
  );
}
