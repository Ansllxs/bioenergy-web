import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Bioenergy · Soluciones de energía solar", template: "%s | Bioenergy" },
  description: "Soluciones solares, almacenamiento y respaldo para hogares y empresas en Costa Rica.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="es-CR"><body>{children}</body></html>;
}
