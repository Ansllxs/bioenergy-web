import Image from "next/image";
import Link from "next/link";
import { Camera, Mail, MapPin, MessageCircle } from "lucide-react";
import { contact } from "@/data/bioenergy";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <Link href="/" aria-label="Bioenergy, inicio"><Image src="/logos/bioenergy.png" width={240} height={79} alt="Bioenergy Soluciones de Energía Solar" /></Link>
        <address>
          <a href={contact.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={22} /> {contact.phone}</a>
          <a href={`mailto:${contact.email}`}><Mail size={22} /> {contact.email}</a>
          <span><MapPin size={22} /> {contact.location}</span>
          <a href={contact.instagram} target="_blank" rel="noreferrer"><Camera size={22} /> @bioenergy.sol</a>
        </address>
      </div>
      <p className="site-credit">Creado en 2017 Derechos Reservados 2026 diseñado por Angie Alpízar</p>
    </footer>
  );
}
