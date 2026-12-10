import { AnimatedNumber } from "@/components/animations/animated-number";
import { BrandTechnologies } from "@/components/sections/brand-technologies";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { PublicSite } from "@/components/layout/public-site";
import { SiteHeader } from "@/components/layout/site-header";
import { Link } from "@/i18n/navigation";
import { localeOf, localizedMetadata } from "@/i18n/seo";
import { JsonLd, breadcrumbGraph } from "@/i18n/structured-data";
import styles from "./about.module.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: requested } = await params;
  const locale = localeOf(requested);
  const t = await getTranslations({ locale, namespace: "meta" });
  return localizedMetadata(locale, "/about", t("aboutTitle"), t("aboutDescription"));
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: requested } = await params;
  const locale = localeOf(requested);
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const nav = await getTranslations("nav");
  const work = t.raw("steps") as [string, string][];

  return (
    <PublicSite>
      <JsonLd data={breadcrumbGraph(locale, [{ name: nav("home"), path: "/" }, { name: nav("about"), path: "/about" }])} />
      <div className={styles.heroStage}>
        <section className={`hero ${styles.hero}`}>
          <div className={styles.heroImage}>
            <Image className="hero-media" fill src="/images/equipo-bioenergy.webp" alt={t("heroAlt")} sizes="100vw" preload />
          </div>
          <SiteHeader active="/about" />
          <div className={`shell hero-content ${styles.heroCopy}`}>
            <p className="eyebrow">{t("kicker")}</p>
            <h1 className={styles.heroTitle}>
              <span className={styles.titleLine}>{t("line1")}</span>{" "}
              <span className={styles.titleLine}>{t("line2")}</span>{" "}
              <em className={styles.titleLine}>{t("line3")}</em>
            </h1>
            <p>{t("intro")}</p>
          </div>
        </section>
      </div>

      <section className={`band ${styles.clip}`} aria-labelledby="historia">
        <div className="shell">
          <div className={styles.story}>
            <ScrollReveal className={`section-heading ${styles.fromLeft}`}>
              <p className="eyebrow">{t("storyEyebrow")}</p>
              <h2 id="historia">{t("storyTitle")} <em>{t("storyEmphasis")}</em></h2>
            </ScrollReveal>
            <ScrollReveal className={`about-copy ${styles.storyCopy} ${styles.fromRight}`}>
              <p>{t("story1")}</p>
              <p>{t("story2")}</p>
            </ScrollReveal>
          </div>
          <div className={styles.numbers} aria-label={t("statsLabel")}>
            <ScrollReveal className={styles.number}><dl><dt>{t("projectsDone")}</dt><dd><AnimatedNumber value="+200" /></dd></dl></ScrollReveal>
            <ScrollReveal className={styles.number}><dl><dt>{t("years")}</dt><dd><AnimatedNumber value="8+" /></dd></dl></ScrollReveal>
            <ScrollReveal className={styles.number}><dl><dt>{t("provinces")}</dt><dd><AnimatedNumber value="7" /></dd></dl></ScrollReveal>
          </div>
        </div>
      </section>

      <section className={`band band-dark ${styles.team}`} aria-labelledby="equipo">
        <div className="shell">
          <div className={styles.teamIntro}>
            <ScrollReveal className="section-heading">
              <p className="eyebrow">{t("teamEyebrow")}</p>
              <h2 id="equipo">{t("teamTitle")} <em>{t("teamEmphasis")}</em></h2>
            </ScrollReveal>
            <ScrollReveal className="about-copy">
              <p>{t("teamBody")}</p>
            </ScrollReveal>
          </div>
          <div className={styles.teamPhotos}>
            <ScrollReveal className={styles.fromLeft}>
              <figure>
                <div className={styles.teamPhoto}>
                  <Image src="/images/about-equipo-alto-cohen.webp" alt={t("teamAlt1")} fill sizes="(max-width: 760px) 90vw, 54vw" />
                </div>
                <figcaption>{t("teamCaption1")}</figcaption>
              </figure>
            </ScrollReveal>
            <ScrollReveal className={styles.fromRight}>
              <figure>
                <div className={styles.teamPhoto}>
                  <Image src="/images/about-equipo-oficial.webp" alt={t("teamAlt2")} fill sizes="(max-width: 760px) 90vw, 40vw" />
                </div>
                <figcaption>{t("teamCaption2")}</figcaption>
              </figure>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className={`band ${styles.clip}`} aria-labelledby="especialidad">
        <div className="shell about-row">
          <ScrollReveal className={`${styles.installation} ${styles.fromLeft}`}>
            <Image src="/images/almacenamiento.webp" alt={t("specialtyAlt")} width={1000} height={750} sizes="(max-width: 760px) 90vw, 46vw" />
          </ScrollReveal>
          <ScrollReveal className={`section-heading ${styles.fromRight}`}>
            <p className="eyebrow">{t("specialtyEyebrow")}</p>
            <h2 id="especialidad">{t("specialtyTitle")} <em>{t("specialtyEmphasis")}</em></h2>
            <div className="about-copy">
              <p>{t("specialty1")}</p>
              <p>{t("specialty2")}</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className={`band ${styles.process}`} aria-labelledby="proceso">
        <div className="shell">
          <ScrollReveal className="section-heading">
            <p className="eyebrow">{t("processEyebrow")}</p>
            <h2 id="proceso">{t("processTitle")} <em>{t("processEmphasis")}</em></h2>
          </ScrollReveal>
          <ol className={styles.steps}>
            {work.map(([title, description], index) => (
              <li key={title}>
                <span className={styles.stepNumber} aria-hidden="true">0{index + 1}</span>
                <ScrollReveal>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </ScrollReveal>
              </li>
            ))}
          </ol>
          <Link href="/projects" className={`text-link ${styles.projectLink}`}>{t("viewProjects")} <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>

      <BrandTechnologies
        eyebrow={t("brandsEyebrow")}
        title={t("brandsTitle")}
        emphasis={t("brandsEmphasis")}
        body={t("brandsBody")}
        labels={{
          inverters: t("brandsInverters"),
          storage: t("brandsStorage"),
          pumping: t("brandsPumping"),
          generation: t("brandsGeneration"),
        }}
      />
    </PublicSite>
  );
}
