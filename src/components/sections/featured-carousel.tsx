"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import gsap from "gsap";
import styles from "./featured-carousel.module.css";

export type FeaturedSlide = {
  slug: string;
  name: string;
  location: string;
  image: string;
  alt: string;
  metrics: string[];
};

const INTERVAL = 3;
const FADE = 0.6;

export function FeaturedCarousel({ projects }: { projects: FeaturedSlide[] }) {
  const root = useRef<HTMLDivElement>(null);
  const showRef = useRef<() => void>(() => {});
  const holdRef = useRef<(reason: string, on: boolean) => void>(() => {});
  const reducedRef = useRef(false);
  const manualRef = useRef(false);
  const [active, setActive] = useState(0);
  const [manual, setManual] = useState(false);
  const [motionOff, setMotionOff] = useState(false);

  useEffect(() => {
    const element = root.current;
    if (!element || projects.length < 2) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const holds = new Set<string>();
    const slides = () => [...element.querySelectorAll<HTMLElement>("[data-slide]")];
    let clock: gsap.core.Timeline | null = null;
    let transition: gsap.core.Timeline | null = null;
    let index = 0;
    reducedRef.current = preference.matches;
    if (preference.matches) holds.add("reduced");

    function mediaOf(slide: HTMLElement | undefined) {
      return slide?.querySelector<HTMLElement>("[data-slide-media]") ?? null;
    }

    function blocked() {
      return holds.size > 0;
    }

    function sync() {
      if (preference.matches) {
        clock?.kill();
        clock = null;
        transition?.pause();
        return;
      }
      if (blocked()) {
        clock?.pause();
        transition?.pause();
        return;
      }
      if (transition && transition.progress() < 1) {
        transition.resume();
        return;
      }
      if (clock && clock.progress() < 1) {
        clock.resume();
        return;
      }
      clock?.kill();
      const image = mediaOf(slides()[index]);
      clock = gsap.timeline({ onComplete: () => showRef.current() });
      if (image) clock.to(image, { scale: 1.06, duration: INTERVAL, ease: "none" });
    }

    function show() {
      const items = slides();
      const from = index;
      const to = (from + 1) % items.length;
      const current = items[from];
      const next = items[to];
      if (!current || !next || to === from) return;

      index = to;
      setActive(to);
      transition?.kill();
      clock?.kill();
      clock = null;
      const currentImage = mediaOf(current);
      const nextImage = mediaOf(next);
      gsap.killTweensOf([current, next, currentImage, nextImage].filter(Boolean));

      if (preference.matches) {
        gsap.set(items, { autoAlpha: 0 });
        gsap.set(next, { autoAlpha: 1 });
        return;
      }

      gsap.set(next, { autoAlpha: 1, zIndex: 2, opacity: 0 });
      gsap.set(current, { zIndex: 1 });
      if (nextImage) gsap.set(nextImage, { scale: 1 });
      transition = gsap.timeline({
        onComplete: () => {
          gsap.set(items, { autoAlpha: 0, zIndex: 0 });
          gsap.set(next, { autoAlpha: 1, zIndex: 1 });
          sync();
        },
      });
      transition.to(next, { opacity: 1, duration: FADE, ease: "power1.inOut" }, 0);
      transition.to(current, { opacity: 0, duration: FADE, ease: "power1.inOut" }, 0);
    }

    function hold(reason: string, on: boolean) {
      if (on) holds.add(reason);
      else holds.delete(reason);
      sync();
    }

    showRef.current = show;
    holdRef.current = hold;

    const observer = new IntersectionObserver(([entry]) => {
      hold("hidden", !entry?.isIntersecting);
    }, { threshold: 0 });

    function onPreference() {
      reducedRef.current = preference.matches;
      setMotionOff(preference.matches);
      hold("reduced", preference.matches);
    }

    function onVisibility() {
      hold("tab", document.hidden);
    }

    holds.add("hidden");
    setMotionOff(preference.matches);
    observer.observe(element);
    preference.addEventListener("change", onPreference);
    document.addEventListener("visibilitychange", onVisibility);
    if (element.contains(document.activeElement)) holds.add("focus");
    if (document.hidden) holds.add("tab");

    return () => {
      observer.disconnect();
      preference.removeEventListener("change", onPreference);
      document.removeEventListener("visibilitychange", onVisibility);
      transition?.kill();
      clock?.kill();
      showRef.current = () => {};
      holdRef.current = () => {};
    };
  }, [projects.length]);

  function togglePlayback() {
    if (reducedRef.current) return;
    const next = !manualRef.current;
    manualRef.current = next;
    setManual(next);
    holdRef.current("manual", next);
  }

  return (
    <div
      ref={root}
      className={styles.carousel}
      role="region"
      aria-roledescription="carrusel"
      aria-label="Proyectos destacados"
      onFocusCapture={() => holdRef.current("focus", true)}
      onBlurCapture={(event) => {
        const next = event.relatedTarget;
        if (!(next instanceof Node) || !event.currentTarget.contains(next)) holdRef.current("focus", false);
      }}
    >
      <div className={styles.stage} data-carousel-frame>
        {projects.map((project, index) => {
          const selected = index === active;
          return (
            <article
              key={project.slug}
              className={styles.slide}
              data-slide
              aria-hidden={selected ? undefined : true}
              inert={selected ? undefined : true}
              aria-label={project.name}
            >
              <div className={styles.media} data-slide-media>
                <Image src={project.image} alt={project.alt} fill sizes="(max-width: 760px) 100vw, 62vw" priority={index === 0} />
              </div>
              <div className={styles.copy} data-slide-copy>
                <h3>{project.name}</h3>
                <p>{project.location}</p>
                <p className={styles.metrics}>{project.metrics.join(" · ")}</p>
                <Link className="text-link" href={`/projects/${project.slug}`}>Ver proyecto <ArrowRight size={18} /></Link>
              </div>
            </article>
          );
        })}
        <button
          type="button"
          className={styles.pause}
          aria-pressed={manual || motionOff}
          aria-label={motionOff ? "Reproducción automática desactivada" : manual ? "Reproducir proyectos" : "Pausar proyectos"}
          onClick={togglePlayback}
        >
          {manual || motionOff ? <Play size={13} /> : <Pause size={13} />}
        </button>
      </div>
    </div>
  );
}
