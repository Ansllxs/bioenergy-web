"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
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
const SLIDE = 0.8;

function whenReady(slide: HTMLElement) {
  const image = slide.querySelector("img");
  if (!image) return Promise.resolve();
  if (image.loading === "lazy") image.loading = "eager";
  if (image.complete && image.naturalWidth > 0) return Promise.resolve();
  return new Promise<void>((resolve) => {
    const finish = () => resolve();
    image.addEventListener("load", finish, { once: true });
    image.addEventListener("error", finish, { once: true });
  });
}

export function FeaturedCarousel({ projects }: { projects: FeaturedSlide[] }) {
  const root = useRef<HTMLDivElement>(null);
  const showRef = useRef<() => void>(() => {});
  const holdRef = useRef<(reason: string, on: boolean) => void>(() => {});
  const reducedRef = useRef(false);
  const manualRef = useRef(false);
  const [active, setActive] = useState(0);
  const [manual, setManual] = useState(false);
  const [motionOff, setMotionOff] = useState(false);
  const signature = projects.map((project) => `${project.slug}:${project.name}:${project.metrics.join("|")}`).join(";");
  const [slideKey, setSlideKey] = useState(signature);
  if (slideKey !== signature) {
    setSlideKey(signature);
    setActive(0);
  }

  useEffect(() => {
    const element = root.current;
    if (!element || projects.length < 2) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const holds = new Set<string>();
    const slides = () => [...element.querySelectorAll<HTMLElement>("[data-slide]")];
    let clock: gsap.core.Tween | null = null;
    let transition: gsap.core.Timeline | null = null;
    let index = 0;
    let sliding = false;
    reducedRef.current = preference.matches;
    if (preference.matches) holds.add("reduced");

    function release(items: HTMLElement[]) {
      gsap.killTweensOf(items);
      gsap.set(items, { clearProps: "transform" });
    }

    function blocked() {
      return holds.size > 0;
    }

    function sync() {
      if (preference.matches) {
        clock?.kill();
        clock = null;
        if (transition) {
          transition.kill();
          transition = null;
          sliding = false;
          release(slides());
        }
        return;
      }
      if (blocked()) {
        clock?.pause();
        transition?.pause();
        return;
      }
      if (sliding) {
        transition?.resume();
        return;
      }
      if (clock && clock.progress() < 1) {
        clock.resume();
        return;
      }
      const upcoming = slides()[(index + 1) % slides().length];
      if (upcoming) void whenReady(upcoming);
      clock?.kill();
      clock = gsap.delayedCall(INTERVAL, () => showRef.current());
    }

    function show() {
      if (sliding || preference.matches) return;
      const items = slides();
      const from = index;
      const to = (from + 1) % items.length;
      const current = items[from];
      const next = items[to];
      if (!current || !next || to === from) return;

      sliding = true;
      clock?.kill();
      clock = null;
      transition?.kill();
      gsap.killTweensOf([current, next]);
      void whenReady(next).then(() => {
        if (!element?.isConnected || !sliding) return;
        gsap.set(current, { xPercent: 0 });
        gsap.set(next, { xPercent: 100 });
        transition = gsap.timeline({
          onComplete: () => {
            index = to;
            current.removeAttribute("data-current");
            next.setAttribute("data-current", "true");
            release([current, next]);
            setActive(to);
            sliding = false;
            transition = null;
            sync();
          },
        });
        transition.to(current, { xPercent: -100, duration: SLIDE, ease: "power3.inOut" }, 0);
        transition.to(next, { xPercent: 0, duration: SLIDE, ease: "power3.inOut" }, 0);
      });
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
      if (preference.matches) {
        sliding = false;
        transition?.kill();
        transition = null;
        release(slides());
      }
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
      sliding = false;
      transition?.kill();
      clock?.kill();
      release(slides());
      showRef.current = () => {};
      holdRef.current = () => {};
    };
  }, [signature, projects.length]);

  function togglePlayback() {
    if (reducedRef.current) return;
    const next = !manualRef.current;
    manualRef.current = next;
    setManual(next);
    holdRef.current("manual", next);
  }

  const upcoming = projects.length ? (active + 1) % projects.length : 0;
  const t = useTranslations("carousel");

  return (
    <div
      ref={root}
      className={styles.carousel}
      role="region"
      aria-roledescription={t("role")}
      aria-label={t("label")}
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
              key={`${project.slug}-${project.name}`}
              className={styles.slide}
              data-slide
              data-current={selected ? "true" : undefined}
              aria-hidden={selected ? undefined : true}
              inert={selected ? undefined : true}
              aria-label={project.name}
            >
              <div className={styles.media} data-slide-media>
                <Image src={project.image} alt={project.alt} fill sizes="(max-width: 760px) 100vw, 62vw" priority={index === active || index === upcoming} />
              </div>
              <div className={styles.copy} data-slide-copy>
                <h3>{project.name}</h3>
                <p>{project.location}</p>
                <p className={styles.metrics}>{project.metrics.join(" · ")}</p>
                <Link className="text-link" href={`/projects/${project.slug}`}>{t("view")} <ArrowRight size={18} /></Link>
              </div>
            </article>
          );
        })}
        <button
          type="button"
          className={styles.pause}
          aria-pressed={manual || motionOff}
          aria-label={motionOff ? t("autoOff") : manual ? t("play") : t("pause")}
          onClick={togglePlayback}
        >
          {manual || motionOff ? <Play size={13} /> : <Pause size={13} />}
        </button>
      </div>
    </div>
  );
}
