"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

function finishOnFocus(target: Element, animation: gsap.core.Animation) {
  const finish = () => {
    animation.progress(1, false);
  };
  target.addEventListener("focusin", finish);
  return () => target.removeEventListener("focusin", finish);
}

export function HomeExperience({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;
    const cleanups: Array<() => void> = [];
    const motion = gsap.matchMedia();

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        const hero = element.querySelector<HTMLElement>(".home-hero");
        const kicker = element.querySelector("[data-hero-kicker]");
        const lines = gsap.utils.toArray<HTMLElement>("[data-hero-line]", element);
        const copy = element.querySelector("[data-hero-copy]");
        const actions = element.querySelectorAll(".hero-actions .button");
        const media = hero?.querySelector(".hero-media");

        const entrance = gsap.timeline({ defaults: { ease: "power3.out" } });
        if (kicker) entrance.from(kicker, { y: 18, opacity: 0, duration: 0.8 }, 0.05);
        if (lines.length) entrance.from(lines, { y: 28, duration: 1.05, stagger: 0.14 }, 0.12);
        if (copy) entrance.from(copy, { y: 18, opacity: 0, duration: 0.85 }, 0.5);
        if (actions.length) entrance.from(actions, { y: 16, opacity: 0, duration: 0.7, stagger: 0.1 }, 0.66);
        if (hero) cleanups.push(finishOnFocus(hero, entrance));

        if (hero && lines.length) {
          const cinematic = gsap.timeline({
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: () => (window.innerWidth < 760 ? "+=420" : "+=720"),
              pin: true,
              scrub: 0.2,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
          lines.forEach((line, index) => {
            cinematic.fromTo(line, { opacity: 0.38, "--glow": 0 }, {
              opacity: 1,
              "--glow": 1,
              duration: 0.28,
              ease: "power2.out",
            }, 0.06 + index * 0.2);
          });
          if (media) {
            cinematic.fromTo(media, { yPercent: -2, scale: 1.05 }, {
              yPercent: 5,
              scale: 1.09,
              duration: 1,
              ease: "none",
            }, 0);
          }
          const content = hero.querySelector(".hero-content");
          if (content) cinematic.fromTo(content, { y: 0 }, { y: 42, duration: 0.34, ease: "power1.out" }, 0.68);
        }

        const stats = element.querySelector("[data-home-stats]");
        if (stats) {
          const figures = stats.querySelectorAll("[data-stat]");
          const rules = stats.querySelectorAll("[data-rule]");
          const figuresIn = gsap.from(figures, {
            y: 22,
            opacity: 0,
            stagger: 0.1,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: { trigger: stats, start: "top 84%", once: true },
          });
          cleanups.push(finishOnFocus(stats, figuresIn));
          if (rules.length) {
            gsap.from(rules, {
              scaleY: 0,
              stagger: 0.1,
              duration: 0.7,
              ease: "power2.inOut",
              scrollTrigger: { trigger: stats, start: "top 82%", once: true },
            });
          }
        }

        const solutions = element.querySelector("[data-home-solutions]");
        if (solutions) {
          const heading = solutions.querySelectorAll("[data-solutions-copy] > *");
          const headingIn = gsap.from(heading, {
            y: 36,
            stagger: 0.12,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: solutions, start: "top 78%", once: true },
          });
          cleanups.push(finishOnFocus(solutions, headingIn));

          solutions.querySelectorAll<HTMLElement>("[data-solution]").forEach((card, index) => {
            const mask = card.querySelector("[data-mask]");
            const photo = card.querySelector("[data-photo]");
            const shot = card.querySelector("[data-shot]");
            const words = card.querySelectorAll("[data-solution-copy] > *");
            if (mask) {
              gsap.fromTo(mask, { clipPath: "inset(100% 0% 0% 0%)" }, {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.05,
                delay: index * 0.08,
                ease: "power3.inOut",
                scrollTrigger: { trigger: card, start: "top 86%", once: true },
              });
            }
            if (photo) {
              gsap.fromTo(photo, { yPercent: 6 }, {
                yPercent: -6,
                ease: "none",
                scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 0.6 },
              });
            }
            if (shot) {
              gsap.fromTo(shot, { scale: 1.12 }, {
                scale: 1,
                duration: 1.15,
                ease: "power2.out",
                scrollTrigger: { trigger: card, start: "top 88%", once: true },
              });
            }
            if (words.length) {
              gsap.from(words, {
                y: 18,
                duration: 0.7,
                stagger: 0.08,
                delay: 0.2 + index * 0.06,
                ease: "power2.out",
                scrollTrigger: { trigger: card, start: "top 82%", once: true },
              });
            }
            if (!shot || !window.matchMedia("(hover: hover)").matches) return;
            const enter = () => gsap.to(shot, { scale: 1.06, duration: 0.8, ease: "power2.out", overwrite: "auto" });
            const leave = () => gsap.to(shot, { scale: 1, duration: 0.9, ease: "power2.out", overwrite: "auto" });
            card.addEventListener("pointerenter", enter);
            card.addEventListener("pointerleave", leave);
            cleanups.push(() => {
              card.removeEventListener("pointerenter", enter);
              card.removeEventListener("pointerleave", leave);
            });
          });
        }

        const featured = element.querySelector("[data-home-featured]");
        const frame = element.querySelector("[data-carousel-frame]");
        if (featured) {
          const intro = gsap.from(featured.querySelectorAll("[data-feature-copy] > *"), {
            x: -32,
            stagger: 0.12,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: featured, start: "top 76%", once: true },
          });
          cleanups.push(finishOnFocus(featured, intro));
        }
        if (frame) {
          const reveal = gsap.fromTo(frame, { clipPath: "inset(14% 0% 0% 0% round 24px)" }, {
            clipPath: "inset(0% 0% 0% 0% round 24px)",
            duration: 1.2,
            ease: "power3.inOut",
            clearProps: "clipPath",
            scrollTrigger: { trigger: frame, start: "top 84%", once: true },
          });
          cleanups.push(finishOnFocus(frame, reveal));
        }

        const process = element.querySelector("[data-home-process]");
        if (process) {
          const rail = process.querySelector("[data-rail]");
          const steps = process.querySelectorAll("[data-step]");
          const sequence = gsap.timeline({
            scrollTrigger: {
              trigger: process,
              start: "top 78%",
              end: "bottom 55%",
              scrub: 0.25,
              invalidateOnRefresh: true,
            },
          });
          if (rail) {
            sequence.fromTo(rail, {
              scaleX: () => (window.innerWidth < 760 ? 1 : 0),
              scaleY: () => (window.innerWidth < 760 ? 0 : 1),
            }, {
              scaleX: 1,
              scaleY: 1,
              ease: "none",
              duration: 1,
            }, 0);
          }
          steps.forEach((step, index) => {
            sequence.from(step, { opacity: 0, y: 18, duration: 0.28, ease: "power2.out" }, 0.1 + index * 0.2);
          });
          const label = process.querySelector("[data-process-label]");
          if (label) {
            gsap.from(label, {
              y: 14,
              opacity: 0,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: { trigger: process, start: "top 84%", once: true },
            });
          }
          cleanups.push(finishOnFocus(process, sequence));
        }

        const contact = element.querySelector("[data-home-contact]");
        if (contact) {
          const media = contact.querySelector("[data-contact-media]");
          const items = contact.querySelectorAll("[data-contact-item]");
          const actions = contact.querySelectorAll("[data-contact-actions] .button, [data-contact-actions] button");
          if (media) {
            gsap.fromTo(media, { yPercent: -7 }, {
              yPercent: 7,
              ease: "none",
              scrollTrigger: { trigger: contact, start: "top bottom", end: "bottom top", scrub: 0.35 },
            });
          }
          if (items.length) {
            const reveal = gsap.from(items, {
              y: 34,
              stagger: 0.12,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: contact, start: "top 74%", once: true },
            });
            cleanups.push(finishOnFocus(contact, reveal));
          }
          if (actions.length) {
            gsap.from(actions, {
              y: 18,
              stagger: 0.1,
              duration: 0.75,
              delay: 0.18,
              ease: "power3.out",
              scrollTrigger: { trigger: contact, start: "top 70%", once: true },
            });
          }
        }

        const footer = document.querySelector(".site-footer");
        if (footer) {
          const logo = footer.querySelector(":scope > .footer-inner > a, :scope .footer-inner > a");
          const rows = footer.querySelectorAll("address > *");
          const credit = footer.querySelector(".site-credit");
          const footerTweens: gsap.core.Animation[] = [];
          if (logo) {
            footerTweens.push(gsap.from(logo, {
              y: 22,
              duration: 0.85,
              ease: "power2.out",
              scrollTrigger: { trigger: footer, start: "top 90%", once: true },
            }));
          }
          if (rows.length) {
            footerTweens.push(gsap.from(rows, {
              y: 16,
              opacity: 0,
              stagger: 0.09,
              duration: 0.6,
              ease: "power2.out",
              scrollTrigger: { trigger: footer, start: "top 84%", once: true },
            }));
          }
          if (credit) {
            footerTweens.push(gsap.from(credit, {
              y: 12,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: { trigger: footer, start: "top 96%", once: true },
            }));
          }
          const finish = () => footerTweens.forEach((tween) => tween.progress(1, false));
          footer.addEventListener("focusin", finish);
          cleanups.push(() => footer.removeEventListener("focusin", finish));
        }
      }, element);

      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        autoRaf: false,
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
        prevent: (node) => Boolean(node.closest(".assistant-dialog")),
      });
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      ScrollTrigger.refresh();

      return () => {
        cleanups.forEach((cleanup) => cleanup());
        cleanups.length = 0;
        if (tick) gsap.ticker.remove(tick);
        tick = null;
        gsap.ticker.lagSmoothing(500, 33);
        lenis?.destroy();
        lenis = null;
        context.revert();
      };
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      motion.revert();
    };
  }, []);

  return <div ref={root} className={className}>{children}</div>;
}
