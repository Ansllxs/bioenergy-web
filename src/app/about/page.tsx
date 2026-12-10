import type { Metadata } from "next";
import Image from "next/image";
import { PublicSite } from "@/components/layout/public-site";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <PublicSite>
      <section className="hero">
        <Image className="hero-media" fill src="/images/equipo-bioenergy.webp" alt="Equipo de Bioenergy" sizes="100vw" preload />
        <SiteHeader active="/about" />
        <div className="shell hero-content">
          <p className="eyebrow">Sobre nosotros</p>
          <h1>Ingeniería que<br />transforma<br /><em>la energía.</em></h1>
          <p>Soluciones solares integrales adaptadas a la realidad de Costa Rica.</p>
        </div>
      </section>
      <section className="band">
        <div className="shell">
          <div className="about-row">
            <div className="section-heading"><p className="eyebrow">Nuestra historia</p><h2>Nuestra <em>historia.</em></h2></div>
            <div className="about-copy">
              <p>Somos una empresa costarricense con más de ocho años de experiencia en el diseño, la instalación y el acompañamiento de proyectos solares.</p>
              <p>Trabajamos con hogares, comercios, industrias y el sector agrícola en las siete provincias, incluidas comunidades de difícil acceso.</p>
            </div>
          </div>
          <div className="about-row">
            <Image src="/images/almacenamiento.webp" alt="Equipos de almacenamiento de una instalación de Bioenergy" width={1000} height={750} />
            <div className="section-heading">
              <p className="eyebrow">Nuestra especialidad</p><h2>Soluciones solares <em>con almacenamiento.</em></h2>
              <p className="about-copy">Diseñamos sistemas con baterías para gestionar el consumo y mantener la continuidad de la operación.</p>
            </div>
          </div>
        </div>
      </section>
    </PublicSite>
  );
}
