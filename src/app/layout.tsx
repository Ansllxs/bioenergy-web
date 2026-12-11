import type { Metadata, Viewport } from "next";
import { getLocale } from "next-intl/server";
import { siteIndexable, siteUrl } from "@/i18n/site";
import es from "@/messages/es";
import "./globals.css";

export const instant = false;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: es.meta.homeTitle, template: "%s | Bioenergy" },
  description: es.meta.homeDescription,
  robots: siteIndexable()
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale().catch(() => "es");
  return (
    <html lang={locale === "en" ? "en" : "es-CR"} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
