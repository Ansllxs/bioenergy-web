import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StartProject } from "@/components/assistant/project-assistant";

const navigation = [
  { href: "/", label: "Inicio" },
  { href: "/projects", label: "Casos de éxito" },
  { href: "/about", label: "Sobre nosotros" },
  { href: "/contact", label: "Contacto" },
];

export function SiteHeader({ active }: { active?: string }) {
  return (
    <header className="site-header">
      <Link href="/" aria-label="Bioenergy, inicio">
        <Image src="/logos/bioenergy.png" alt="Bioenergy Soluciones de Energía Solar" width={185} height={61} priority />
      </Link>
      <nav aria-label="Navegación principal">
        {navigation.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={active === href ? "page" : undefined}>{label}</Link>
        ))}
      </nav>
      <StartProject className="button button-paper header-cta">Cotizar proyecto <ArrowRight size={18} /></StartProject>
    </header>
  );
}
