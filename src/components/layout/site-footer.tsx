import Image from "next/image";
import { Camera, Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { contact } from "@/data/bioenergy";
import { Link } from "@/i18n/navigation";

export async function SiteFooter() {
  const t = await getTranslations("nav");
  const footer = await getTranslations("footer");
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <Link href="/" aria-label={t("homeLabel")}><Image src="/logos/bioenergy.png" width={240} height={79} alt={t("logoAlt")} /></Link>
        <address>
          <a href={contact.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={22} /> {contact.phone}</a>
          <a href={`mailto:${contact.email}`}><Mail size={22} /> {contact.email}</a>
          <span><MapPin size={22} /> {contact.location}</span>
          <a href={contact.instagram} target="_blank" rel="noreferrer"><Camera size={22} /> @bioenergy.sol</a>
        </address>
      </div>
      <div className="site-credit">
        <div className="shell site-credit-row">
          <p>
            <span>{footer("since")}</span>
            <span>{footer("rights")}</span>
          </p>
          <p className="site-credit-studio">
            <span>{footer("by")}</span>
            <a href="https://www.instagram.com/nuvolastudio.cr/" target="_blank" rel="noopener noreferrer">
              NUVOLA STUDIO
              <Instagram size={15} aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
