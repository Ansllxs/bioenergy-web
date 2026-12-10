import { AnimatedNumber } from "@/components/animations/animated-number";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { PublicSite } from "@/components/layout/public-site";
import { SiteHeader } from "@/components/layout/site-header";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "Sobre nosotros",
  description: "Conocé al equipo costarricense de Bioenergy y cómo diseña, instala y acompaña proyectos solares en todo el país.",
};

const work = [
  { title: "Diagnóstico en sitio", description: "Revisamos el consumo, la instalación existente y las condiciones del lugar, incluida la orientación y la sombra." },
  { title: "Diseño del sistema", description: "Dimensionamos los paneles, inversores, baterías y protecciones según el uso y las condiciones del proyecto." },
  { title: "Instalación y puesta en marcha", description: "Integramos los equipos, revisamos su funcionamiento y configuramos el monitoreo." },
  { title: "Soporte y mantenimiento", description: "Damos seguimiento al sistema y acompañamos al cliente con soporte técnico y mantenimiento." },
];

export default function AboutPage() {
  return (
    <PublicSite>
      <div className={styles.heroStage}>
        <section className={`hero ${styles.hero}`}>
          <div className={styles.heroImage}>
            <Image className="hero-media" fill src="/images/equipo-bioenergy.webp" alt="Equipo de Bioenergy junto a una instalación eléctrica" sizes="100vw" preload />
          </div>
          <SiteHeader active="/about" />
          <div className={`shell hero-content ${styles.heroCopy}`}>
            <p className="eyebrow">Sobre nosotros</p>
            <h1 className={styles.heroTitle}>
              <span className={styles.titleLine}>Ingeniería que</span>{" "}
              <span className={styles.titleLine}>transforma</span>{" "}
              <em className={styles.titleLine}>la energía.</em>
            </h1>
            <p>Soluciones solares integrales adaptadas a la realidad de Costa Rica.</p>
          </div>
        </section>
      </div>

      <section className={`band ${styles.clip}`} aria-labelledby="historia">
        <div className="shell">
          <div className={styles.story}>
            <ScrollReveal className={`section-heading ${styles.fromLeft}`}>
              <p className="eyebrow">Sobre Bioenergy</p>
              <h2 id="historia">Nuestra <em>historia.</em></h2>
            </ScrollReveal>
            <ScrollReveal className={`about-copy ${styles.storyCopy} ${styles.fromRight}`}>
              <p>Somos una empresa costarricense con más de ocho años de experiencia en energía fotovoltaica. Diseñamos, instalamos y damos seguimiento a sistemas solares en las siete provincias.</p>
              <p>Hemos trabajado con hogares, comercios, industrias, fincas e instituciones educativas. En zonas de difícil acceso, como la Escuela Alto Cohen en Talamanca, la energía solar también permite llevar infraestructura eléctrica a comunidades alejadas.</p>
            </ScrollReveal>
          </div>
          <div className={styles.numbers} aria-label="Bioenergy en cifras">
            <ScrollReveal className={styles.number}><dl><dt>Proyectos realizados</dt><dd><AnimatedNumber value="+200" /></dd></dl></ScrollReveal>
            <ScrollReveal className={styles.number}><dl><dt>Años de experiencia</dt><dd><AnimatedNumber value="8+" /></dd></dl></ScrollReveal>
            <ScrollReveal className={styles.number}><dl><dt>Provincias con cobertura</dt><dd><AnimatedNumber value="7" /></dd></dl></ScrollReveal>
          </div>
        </div>
      </section>

      <section className={`band band-dark ${styles.team}`} aria-labelledby="equipo">
        <div className="shell">
          <div className={styles.teamIntro}>
            <ScrollReveal className="section-heading">
              <p className="eyebrow">El equipo</p>
              <h2 id="equipo">Las personas detrás de <em>cada instalación.</em></h2>
            </ScrollReveal>
            <ScrollReveal className="about-copy">
              <p>Nuestro equipo técnico reúne diseño eléctrico, instalación fotovoltaica e integración de baterías. Participamos en capacitaciones en Costa Rica y en el exterior para conocer nuevas tecnologías de almacenamiento, conversión y control.</p>
            </ScrollReveal>
          </div>
          <div className={styles.teamPhotos}>
            <ScrollReveal className={styles.fromLeft}>
              <figure>
                <div className={styles.teamPhoto}>
                  <Image src="/images/about-equipo-alto-cohen.webp" alt="Integrantes de Bioenergy con camisas verdes de la empresa junto al sistema eléctrico de Alto Cohen" fill sizes="(max-width: 760px) 90vw, 54vw" />
                </div>
                <figcaption>Equipo de Bioenergy en la Escuela Alto Cohen, Talamanca.</figcaption>
              </figure>
            </ScrollReveal>
            <ScrollReveal className={styles.fromRight}>
              <figure>
                <div className={styles.teamPhoto}>
                  <Image src="/images/about-equipo-oficial.webp" alt="Integrantes de Bioenergy con camisas azules de la empresa junto a inversores y baterías" fill sizes="(max-width: 760px) 90vw, 40vw" />
                </div>
                <figcaption>Equipo técnico junto a los inversores y baterías.</figcaption>
              </figure>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className={`band ${styles.clip}`} aria-labelledby="especialidad">
        <div className="shell about-row">
          <ScrollReveal className={`${styles.installation} ${styles.fromLeft}`}>
            <Image src="/images/almacenamiento.webp" alt="Baterías del sistema instalado por Bioenergy en Verdulería Don Joaquín" width={1000} height={750} sizes="(max-width: 760px) 90vw, 46vw" />
          </ScrollReveal>
          <ScrollReveal className={`section-heading ${styles.fromRight}`}>
            <p className="eyebrow">Nuestra especialidad</p>
            <h2 id="especialidad">Soluciones solares <em>con almacenamiento.</em></h2>
            <div className="about-copy">
              <p>Diseñamos sistemas híbridos y aislados de la red con baterías de litio. Según el proyecto, el almacenamiento puede servir para usar energía solar más tarde, respaldar cargas críticas o dar autonomía a una propiedad.</p>
              <p>También trabajamos en instalaciones eléctricas, bombeo solar y generación de respaldo, de acuerdo con las necesidades del sitio.</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className={`band ${styles.process}`} aria-labelledby="proceso">
        <div className="shell">
          <ScrollReveal className="section-heading">
            <p className="eyebrow">Cómo trabajamos</p>
            <h2 id="proceso">Del diagnóstico al <em>seguimiento.</em></h2>
          </ScrollReveal>
          <ol className={styles.steps}>
            {work.map(({ title, description }, index) => (
              <li key={title}>
                <span className={styles.stepNumber} aria-hidden="true">0{index + 1}</span>
                <ScrollReveal>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </ScrollReveal>
              </li>
            ))}
          </ol>
          <Link href="/projects" className={`text-link ${styles.projectLink}`}>Ver casos de éxito <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </PublicSite>
  );
}
