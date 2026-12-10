import { ArrowRight, MessageCircle } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { StartProject } from "@/components/assistant/project-assistant";
import { PublicSite } from "@/components/layout/public-site";
import { SiteHeader } from "@/components/layout/site-header";
import { HeroVideo } from "@/components/sections/hero-video";
import { whatsappHref } from "@/lib/whatsapp";
import { localeOf, localizedMetadata } from "@/i18n/seo";
import { JsonLd, breadcrumbGraph } from "@/i18n/structured-data";
import styles from "./contact.module.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: requested } = await params;
  const locale = localeOf(requested);
  const t = await getTranslations({ locale, namespace: "meta" });
  return localizedMetadata(locale, "/contact", t("contactTitle"), t("contactDescription"));
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: requested } = await params;
  const locale = localeOf(requested);
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const nav = await getTranslations("nav");

  return (
    <PublicSite showAssistantLauncher={false}>
      <JsonLd data={breadcrumbGraph(locale, [{ name: nav("home"), path: "/" }, { name: nav("contact"), path: "/contact" }])} />
      <div className="hero-stage">
      <section className={`hero ${styles.hero}`}>
        <HeroVideo
          src="/videos/projects/verduleria-don-joaquin-1.mp4"
          poster="/images/projects/verduleria-don-joaquin-video-1.webp"
        />
        <SiteHeader active="/contact" />
        <div className={`shell hero-content ${styles.content}`}>
          <p className="eyebrow">{t("kicker")}</p>
          <h1 className="hero-title">
            <span className="title-line">{t("line1")}</span>
            <em className="title-line">{t("line2")}</em>
          </h1>
          <p>{t("body")}</p>
          <div className="hero-actions">
            <a className="button button-paper" href={whatsappHref(locale)} target="_blank" rel="noreferrer">
              <MessageCircle size={19} aria-hidden="true" /> WhatsApp
            </a>
            <StartProject className="button button-outline">
              {t("evaluate")} <ArrowRight size={17} aria-hidden="true" />
            </StartProject>
          </div>
        </div>
      </section>
      </div>
    </PublicSite>
  );
}
