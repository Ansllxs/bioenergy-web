import { AnimatedNumber } from "@/components/animations/animated-number";
import { HomeExperience } from "@/components/animations/home-experience";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BatteryCharging, Droplet, MapPin, MessageCircle, Sun, Zap } from "lucide-react";
import { StartProject } from "@/components/assistant/project-assistant";
import { PublicSite } from "@/components/layout/public-site";
import { SiteHeader } from "@/components/layout/site-header";
import { FeaturedCarousel, type FeaturedSlide } from "@/components/sections/featured-carousel";
import { HeroVideo } from "@/components/sections/hero-video";
import { contact, projects } from "@/data/bioenergy";
import styles from "./home.module.css";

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

const featuredSlugs = ["verduleria-don-joaquin", "casa-atenas", "mts-multiservicios", "clinica-san-erasmo"];

const featured: FeaturedSlide[] = featuredSlugs.flatMap((slug) => {
  const project = projects.find((item) => item.slug === slug);
  if (!project) return [];
  return [{
    slug: project.slug,
    name: project.name,
    location: project.location,
    image: project.image,
    alt: project.alt,
    metrics: [project.power, project.storage].filter((metric): metric is string => metric !== undefined),
  }];
});

export default function HomePage() {
  return (
    <PublicSite>
      <HomeExperience className={styles.root}>
      <section className="hero home-hero">
        <HeroVideo />
        <SiteHeader active="/" />
        <div className="shell hero-content">
          <p className="eyebrow" data-hero-kicker>Energía solar en Costa Rica</p>
          <h1 className="hero-title" data-home-intro>
            <span className="title-line" data-hero-line>Soluciones</span>
            <span className="title-line" data-hero-line>energéticas</span>
            <em className="title-line" data-hero-line>reales.</em>
          </h1>
          <p data-hero-copy>Diseñamos, instalamos y acompañamos proyectos de energía solar eficientes y adaptados a cada necesidad.</p>
          <div className="hero-actions">
            <StartProject className="button button-accent">Evaluar mi proyecto <ArrowRight size={19} /></StartProject>
            <a className="button button-outline" href={contact.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={19} /> WhatsApp</a>
          </div>
        </div>
      </section>

      <section className={`stats ${styles.stats}`} aria-label="Bioenergy en cifras" data-home-stats>
        <div className="shell stats-grid">
          <div data-stat><strong><AnimatedNumber value="+200" /></strong><span>Proyectos realizados</span><span className={styles.rule} data-rule aria-hidden="true" /></div>
          <div data-stat><strong><AnimatedNumber value="8+" /></strong><span>Años de experiencia</span><span className={styles.rule} data-rule aria-hidden="true" /></div>
          <div data-stat><strong><AnimatedNumber value="7" /></strong><span>Provincias con cobertura</span><span className={styles.rule} data-rule aria-hidden="true" /></div>
          <div className="coverage" data-stat><MapPin size={34} strokeWidth={1.3} /><span>Cobertura<br />nacional</span></div>
        </div>
      </section>

      <section className="band band-dark" data-home-solutions>
        <div className="shell solutions-layout">
          <div className="section-heading" data-solutions-copy>
            <p className="eyebrow">Nuestras soluciones</p>
            <h2>Tecnología solar para distintos <em>escenarios.</em></h2>
          </div>
          <div className="solution-grid">
            {solutions.map(({ name, icon: Icon, image, copy }) => (
              <article className={`solution-card ${styles.solution}`} key={name} data-solution>
                <div className={styles.mask} data-mask>
                  <div className={styles.photo} data-photo>
                    <div className={styles.shot} data-shot>
                      <Image fill src={image} alt="" sizes="(max-width: 760px) 45vw, 18vw" />
                    </div>
                  </div>
                </div>
                <div className="solution-content" data-solution-copy><Icon size={25} /><h3>{name}</h3><p>{copy}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`band ${styles.featured}`} data-home-featured>
        <div className="shell spotlight-layout">
          <div className={`section-heading ${styles.featuredCopy}`} data-feature-copy>
            <p className="eyebrow">Casos de éxito</p>
            <h2>Proyectos que generan <em>independencia.</em></h2>
            <p>Más de 200 proyectos desarrollados en Costa Rica. Diseñamos soluciones energéticas para hogares, comercios, industrias y comunidades, adaptándonos a las necesidades de cada proyecto.</p>
            <Link className={styles.catalog} href="/projects">Ver proyectos <ArrowRight size={18} /></Link>
          </div>
          <FeaturedCarousel projects={featured} />
        </div>
      </section>

      <section className="band band-olive" data-home-process>
        <div className="shell">
          <p className="eyebrow" data-process-label>Nuestra metodología</p>
          <ol className={styles.steps}>
            {stages.map(([name, detail], index) => (
              <li key={name} data-step>
                <span className={styles.mark} data-line aria-hidden="true" />
                <div data-step-copy>
                  <span className={styles.number}>0{index + 1}</span>
                  <h3>{name}</h3>
                  <p>{detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.contact} data-home-contact aria-labelledby="contacto-home">
        <div className={styles.contactMedia} data-contact-media aria-hidden="true">
          <Image src="/images/equipo-bioenergy.webp" alt="" fill sizes="100vw" />
        </div>
        <div className={`shell ${styles.contactInner}`}>
          <div className="section-heading">
            <p className="eyebrow" data-contact-item>Contacto</p>
            <h2 id="contacto-home" data-contact-item>Hablemos de <em>su proyecto.</em></h2>
            <p data-contact-item>Soluciones solares integrales y adaptadas a las necesidades reales de cada espacio.</p>
          </div>
          <div className={styles.contactActions} data-contact-actions>
            <a className="button button-accent" href={contact.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={19} /> WhatsApp</a>
            <StartProject className="button button-outline">Evaluar mi proyecto <ArrowRight size={19} /></StartProject>
          </div>
        </div>
      </section>
      </HomeExperience>
    </PublicSite>
  );
}
