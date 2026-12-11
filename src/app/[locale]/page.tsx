import { AnimatedNumber } from "@/components/animations/animated-number";
import { HomeExperience } from "@/components/animations/home-experience";
import { StackedSection } from "@/components/animations/stacked-section";
import Image from "next/image";
import { ArrowRight, BatteryCharging, Droplet, MapPin, MessageCircle, Sun, Zap } from "lucide-react";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { StartProject } from "@/components/assistant/project-assistant";
import { PublicSite } from "@/components/layout/public-site";
import { SiteHeader } from "@/components/layout/site-header";
import { FeaturedCarousel, type FeaturedSlide } from "@/components/sections/featured-carousel";
import { HeroVideo } from "@/components/sections/hero-video";
import { whatsappHref } from "@/lib/whatsapp";
import { localizedProjects, type SectorId } from "@/i18n/localize";
import { Link } from "@/i18n/navigation";
import { localeOf, localizedMetadata } from "@/i18n/seo";
import { JsonLd, serviceGraph } from "@/i18n/structured-data";
import styles from "./home.module.css";

const solutionMedia = [
  { icon: Sun, image: "/images/sistema-on-grid.webp" },
  { icon: Zap, image: "/images/sistema-hibrido.webp" },
  { icon: Droplet, image: "/images/bombeo-solar.webp" },
  { icon: BatteryCharging, image: "/images/almacenamiento.webp" },
];

const featuredSlugs = ["verduleria-don-joaquin", "casa-atenas", "mts-multiservicios", "clinica-san-erasmo"];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: requested } = await params;
  const locale = localeOf(requested);
  const t = await getTranslations({ locale, namespace: "meta" });
  const about = await getTranslations({ locale, namespace: "about" });
  return localizedMetadata(locale, "/", t("homeTitle"), t("homeDescription"), { absolute: true, imageAlt: about("heroAlt") });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: requested } = await params;
  const locale = localeOf(requested);
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const about = await getTranslations("about");
  const sectors = await getTranslations("sectors");
  const names = t.raw("solutionNames") as string[];
  const copies = t.raw("solutionCopy") as string[];
  const stages = t.raw("stages") as [string, string][];
  const catalog = localizedProjects(locale, (id: SectorId) => sectors(id));
  const featured: FeaturedSlide[] = featuredSlugs.flatMap((slug) => {
    const project = catalog.find((item) => item.slug === slug);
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

  return (
    <PublicSite stackCover>
      <JsonLd data={serviceGraph(names, copies)} />
      <HomeExperience className={styles.root}>
      <div className={styles.heroTrack} data-hero-track="true">
      <section className="hero home-hero">
        <HeroVideo />
        <SiteHeader active="/" />
        <div className="shell hero-content">
          <p className="eyebrow" data-hero-kicker>{t("kicker")}</p>
          <h1 className="hero-title" data-home-intro>
            <span className="title-line" data-hero-line>{t("line1")}</span>
            <span className="title-line" data-hero-line>{t("line2")}</span>
            <em className="title-line" data-hero-line>{t("line3")}</em>
          </h1>
          <p data-hero-copy>{t("intro")}</p>
          <div className="hero-actions">
            <StartProject className="button button-accent">{t("evaluate")} <ArrowRight size={19} /></StartProject>
            <a className="button button-outline" href={whatsappHref(locale)} target="_blank" rel="noreferrer"><MessageCircle size={19} /> WhatsApp</a>
          </div>
        </div>
      </section>
      </div>

      <StackedSection zIndex={1} overHero hold className={styles.stackPaper}>
      <section className={`stats ${styles.stats}`} aria-label={t("statsLabel")} data-home-stats>
        <div className="shell stats-grid">
          <div data-stat><strong><AnimatedNumber value="+200" /></strong><span>{t("projectsDone")}</span><span className={styles.rule} data-rule aria-hidden="true" /></div>
          <div data-stat><strong><AnimatedNumber value="8+" /></strong><span>{t("years")}</span><span className={styles.rule} data-rule aria-hidden="true" /></div>
          <div data-stat><strong><AnimatedNumber value="7" /></strong><span>{t("provinces")}</span><span className={styles.rule} data-rule aria-hidden="true" /></div>
          <div className="coverage" data-stat><MapPin size={34} strokeWidth={1.3} /><span>{t("coverageLine1")}<br />{t("coverageLine2")}</span></div>
        </div>
      </section>
      </StackedSection>

      <StackedSection zIndex={2} cover hold>
      <section className="band band-dark" data-home-solutions>
        <div className="shell solutions-layout">
          <div className="section-heading" data-solutions-copy>
            <p className="eyebrow">{t("solutionsEyebrow")}</p>
            <h2>{t("solutionsTitle")} <em>{t("solutionsEmphasis")}</em></h2>
          </div>
          <div className="solution-grid">
            {solutionMedia.map(({ icon: Icon, image }, index) => (
              <article className={`solution-card ${styles.solution}`} key={names[index]} data-solution>
                <div className={styles.mask} data-mask>
                  <div className={styles.photo} data-photo>
                    <div className={styles.shot} data-shot>
                      <Image fill src={image} alt={names[index]} sizes="(max-width: 760px) 45vw, 18vw" />
                    </div>
                  </div>
                </div>
                <div className="solution-content" data-solution-copy><Icon size={25} /><h3>{names[index]}</h3><p>{copies[index]}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      </StackedSection>

      <StackedSection zIndex={3} cover hold className={styles.stackPaper}>
      <section className={`band ${styles.featured}`} data-home-featured>
        <div className="shell spotlight-layout">
          <div className={`section-heading ${styles.featuredCopy}`} data-feature-copy>
            <p className="eyebrow">{t("featuredEyebrow")}</p>
            <h2>{t("featuredTitle")} <em>{t("featuredEmphasis")}</em></h2>
            <p>{t("featuredBody")}</p>
            <Link className={styles.catalog} href="/projects">{t("viewProjects")} <ArrowRight size={18} /></Link>
          </div>
          <FeaturedCarousel projects={featured} />
        </div>
      </section>
      </StackedSection>

      <StackedSection zIndex={4} cover hold>
      <section className="band band-olive" data-home-process>
        <div className="shell">
          <p className="eyebrow" data-process-label>{t("methodEyebrow")}</p>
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
      </StackedSection>

      <StackedSection zIndex={5} cover hold>
      <section className={styles.contact} data-home-contact aria-labelledby="contacto-home">
        <div className={styles.contactMedia} data-contact-media aria-hidden="true">
          <Image src="/images/equipo-bioenergy.webp" alt={about("heroAlt")} fill sizes="100vw" />
        </div>
        <div className={`shell ${styles.contactInner}`}>
          <div className="section-heading">
            <p className="eyebrow" data-contact-item>{t("contactEyebrow")}</p>
            <h2 id="contacto-home" data-contact-item>{t("contactTitle")} <em>{t("contactEmphasis")}</em></h2>
            <p data-contact-item>{t("contactBody")}</p>
          </div>
          <div className={styles.contactActions} data-contact-actions>
            <a className="button button-accent" href={whatsappHref(locale)} target="_blank" rel="noreferrer"><MessageCircle size={19} /> WhatsApp</a>
            <StartProject className="button button-outline">{t("evaluate")} <ArrowRight size={19} /></StartProject>
          </div>
        </div>
      </section>
      </StackedSection>
      </HomeExperience>
    </PublicSite>
  );
}
