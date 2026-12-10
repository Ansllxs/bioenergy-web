import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("meta");
  return {
    metadataBase: new URL("https://www.bioenergysol.com"),
    title: { default: t("homeTitle"), template: "%s | Bioenergy" },
    description: t("homeDescription"),
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CR" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
