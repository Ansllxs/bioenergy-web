import type { Metadata } from "next";
import { ArrowRight, MessageCircle } from "lucide-react";
import { StartProject } from "@/components/assistant/project-assistant";
import { PublicSite } from "@/components/layout/public-site";
import { SiteHeader } from "@/components/layout/site-header";
import { HeroVideo } from "@/components/sections/hero-video";
import { contact } from "@/data/bioenergy";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Contactá a Bioenergy por WhatsApp o iniciá una evaluación de tu proyecto solar en Costa Rica.",
};

export default function ContactPage() {
  return (
    <PublicSite showAssistantLauncher={false}>
      <div className="hero-stage">
      <section className={`hero ${styles.hero}`}>
        <HeroVideo
          src="/videos/projects/verduleria-don-joaquin-1.mp4"
          poster="/images/projects/verduleria-don-joaquin-video-1.webp"
        />
        <SiteHeader active="/contact" />
        <div className={`shell hero-content ${styles.content}`}>
          <p className="eyebrow">Energía solar en Costa Rica</p>
          <h1 className="hero-title">
            <span className="title-line">Hablemos de</span>
            <em className="title-line">su proyecto.</em>
          </h1>
          <p>Soluciones solares integrales y adaptadas a las necesidades reales de cada espacio.</p>
          <div className="hero-actions">
            <a className="button button-paper" href={contact.whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle size={19} aria-hidden="true" /> WhatsApp
            </a>
            <StartProject className="button button-outline">
              Evaluar mi proyecto <ArrowRight size={17} aria-hidden="true" />
            </StartProject>
          </div>
        </div>
      </section>
      </div>
    </PublicSite>
  );
}
