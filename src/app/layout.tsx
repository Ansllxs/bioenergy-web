import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Bioenergy",
    template: "%s | Bioenergy",
  },
  description:
    "Corporate website for Bioenergy, a Costa Rican solar energy company.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
