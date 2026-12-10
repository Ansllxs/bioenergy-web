import type { Metadata } from "next";
import es from "@/messages/es";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bioenergysol.com"),
  title: { default: es.meta.homeTitle, template: "%s | Bioenergy" },
  description: es.meta.homeDescription,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CR" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
