import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { StartProject } from "@/components/assistant/project-assistant";
import { PublicSite } from "@/components/layout/public-site";
import { SiteHeader } from "@/components/layout/site-header";
import { contact, projects } from "@/data/bioenergy";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Contactá a Bioenergy por WhatsApp o iniciá una evaluación de tu proyecto solar en Costa Rica.",
};

export default function ContactPage() {
  const featured = projects[0];

  return (
    <PublicSite>
      <section className={`hero ${styles.hero}`}>
        <Image className="hero-media" src={featured.image} alt={featured.alt} fill sizes="100vw" preload />
        <SiteHeader active="/contact" />
        <div className={`shell hero-content ${styles.content}`}>
          <div className={styles.copy}>
            <p className="eyebrow">Energía solar en Costa Rica</p>
            <h1>Hablemos de<br /><em>su proyecto.</em></h1>
            <p>Soluciones solares integrales y adaptadas a las necesidades reales de cada espacio.</p>
            <div className="hero-actions">
              <a className="button button-paper" href={contact.whatsapp} target="_blank" rel="noreferrer">
                <MessageCircle size={19} aria-hidden="true" /> WhatsApp
              </a>
              <StartProject className="button button-outline">
                <Sparkles size={19} aria-hidden="true" /> Evaluar mi proyecto <ArrowRight size={17} aria-hidden="true" />
              </StartProject>
            </div>
          </div>

          <StartProject className={styles.assistant}>
            <span className={styles.icon}><Sparkles size={24} aria-hidden="true" /></span>
            <span><strong>Asistente Bioenergy</strong><span>Contanos qué necesitás para orientar tu proyecto.</span></span>
            <ArrowRight size={20} aria-hidden="true" />
          </StartProject>

          <p className={styles.credit}>Proyecto comercial<span>{featured.name} · {featured.location}</span></p>
        </div>
      </section>
    </PublicSite>
  );
}
