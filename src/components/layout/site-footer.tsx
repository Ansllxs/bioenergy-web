import Image from "next/image";
import { Camera, Mail, MapPin, MessageCircle } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { contact } from "@/data/bioenergy";
import { Link } from "@/i18n/navigation";
import { whatsappHref } from "@/lib/whatsapp";

export async function SiteFooter({ stackCover = false }: { stackCover?: boolean }) {
  const locale = await getLocale();
  const t = await getTranslations("nav");
  const footer = await getTranslations("footer");
  return (
    <footer className="site-footer" data-stack-cover={stackCover ? "true" : undefined}>
      <div className="shell footer-inner">
        <Link href="/" aria-label={t("homeLabel")}><Image src="/logos/bioenergy.png" width={240} height={79} alt={t("logoAlt")} /></Link>
        <address>
          <a href={whatsappHref(locale)} target="_blank" rel="noreferrer"><MessageCircle size={22} /> {contact.phone}</a>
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
            <span><Link href="/privacy">{footer("privacy")}</Link></span>
          </p>
          <p className="site-credit-studio">
            <span>{footer("by")}</span>
            <a href="https://www.instagram.com/nuvolastudio.cr/" target="_blank" rel="noopener noreferrer">
              NUVOLA STUDIO
              <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
