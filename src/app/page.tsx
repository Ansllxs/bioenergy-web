import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { AnimatedNumber } from "@/components/animations/animated-number";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BatteryCharging, Droplet, MapPin, MessageCircle, Sun, Zap } from "lucide-react";
import { StartProject } from "@/components/assistant/project-assistant";
import { PublicSite } from "@/components/layout/public-site";
import { SiteHeader } from "@/components/layout/site-header";
import { HeroVideo } from "@/components/sections/hero-video";
import { contact, projects } from "@/data/bioenergy";

const solutions = [
  { name: "Conectados a la red", icon: Sun, image: "/images/sistema-on-grid.webp", copy: "Generá energía solar con un sistema conectado a la red eléctrica." },
  { name: "Híbridos", icon: Zap, image: "/images/sistema-hibrido.webp", copy: "Combiná energía solar, baterías y red para respaldar cargas y gestionar el consumo." },
  { name: "Bombeo solar", icon: Droplet, image: "/images/bombeo-solar.webp", copy: "Aprovechá la energía solar para el suministro de agua en fincas y comunidades." },
  { name: "Almacenamiento", icon: BatteryCharging, image: "/images/almacenamiento.webp", copy: "Guardá energía en baterías de litio para usarla cuando tu proyecto la necesite." },
];

const stages = [
  ["Diagnóstico", "Analizamos tus necesidades y las condiciones del sitio."],
  ["Diseño", "Dimensionamos el sistema según el consumo y el recurso solar."],
  ["Implementación", "Instalamos, configuramos y hacemos pruebas en sitio."],
  ["Acompañamiento", "Brindamos soporte, monitoreo y mantenimiento."],
];

export default function HomePage() {
  const featured = projects[0];
  return (
    <PublicSite>
      <div className="hero-stage">
      <section className="hero home-hero">
        <HeroVideo />
        <SiteHeader active="/" />
        <div className="shell hero-content">
          <p className="eyebrow">Energía solar en Costa Rica</p>
          <h1 className="hero-title">
            <span className="title-line">Soluciones</span>
            <span className="title-line">energéticas</span>
            <em className="title-line">reales.</em>
          </h1>
          <p>Diseñamos, instalamos y acompañamos proyectos de energía solar eficientes y adaptados a cada necesidad.</p>
          <div className="hero-actions">
            <StartProject className="button button-accent">Evaluar mi proyecto <ArrowRight size={19} /></StartProject>
            <a className="button button-outline" href={contact.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={19} /> WhatsApp</a>
          </div>
        </div>
      </section>
      </div>

      <section className="stats" aria-label="Bioenergy en cifras">
        <ScrollReveal className="shell stats-grid">
          <div><strong><AnimatedNumber value="+200" /></strong><span>Proyectos realizados</span></div>
          <div><strong><AnimatedNumber value="8+" /></strong><span>Años de experiencia</span></div>
          <div><strong><AnimatedNumber value="7" /></strong><span>Provincias con cobertura</span></div>
          <div className="coverage"><MapPin size={34} strokeWidth={1.3} /><span>Cobertura<br />nacional</span></div>
        </ScrollReveal>
      </section>

      <section className="band band-dark">
        <ScrollReveal className="shell solutions-layout">
          <div className="section-heading">
            <p className="eyebrow">Nuestras soluciones</p>
            <h2>Tecnología solar para distintos <em>escenarios.</em></h2>
          </div>
          <div className="solution-grid">
            {solutions.map(({ name, icon: Icon, image, copy }) => (
              <article className="solution-card" key={name}>
                <Image fill src={image} alt="" sizes="(max-width: 760px) 45vw, 18vw" />
                <div className="solution-content"><Icon size={25} /><h3>{name}</h3><p>{copy}</p></div>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className="band">
        <ScrollReveal className="shell spotlight-layout">
          <div className="section-heading">
            <p className="eyebrow">Casos de éxito</p>
            <h2>Proyectos que generan <em>independencia.</em></h2>
          </div>
          <Link className="spotlight" href={`/projects/${featured.slug}`}>
            <Image src={featured.image} alt={featured.alt} fill sizes="(max-width: 760px) 100vw, 65vw" />
            <div className="spotlight-content">
              <h3>{featured.name}</h3><p>{featured.location}</p>
              <p>{[featured.power, featured.storage].filter((metric) => metric !== undefined).map((metric, index) => <span key={metric}>{index > 0 && " · "}<AnimatedNumber value={metric} /></span>)}</p>
              <span className="text-link">Ver proyecto <ArrowRight size={18} /></span>
            </div>
          </Link>
        </ScrollReveal>
      </section>

      <section className="band band-olive">
        <ScrollReveal className="shell">
          <p className="eyebrow">Nuestra metodología</p>
          <ol className="process-grid">
            {stages.map(([name, detail], index) => <li key={name}><span>0{index + 1}</span><div><h3>{name}</h3><p>{detail}</p></div></li>)}
          </ol>
        </ScrollReveal>
      </section>
    </PublicSite>
  );
}
