"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let hasShownPage = false;

export function PageTransition({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;

    const firstView = !hasShownPage;
    hasShownPage = true;
    if (firstView) return;

    window.scrollTo(0, 0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const home = Boolean(element.querySelector(".home-hero"));
    const fading = [...element.querySelectorAll<HTMLElement>(home ? ".home-hero .hero-media, .home-hero .hero-content" : ".hero-media, .hero-content")];
    const moving = [...element.querySelectorAll<HTMLElement>(home ? "main section:not(.hero)" : ".hero-media, .hero-content, main section:not(.hero)")];
    const footer = element.querySelector<HTMLElement>(":scope > .site-footer");
    if (footer) moving.push(footer);
    if (!fading.length && !moving.length) return;

    const transition = gsap.timeline({
      defaults: { duration: 0.4, ease: "power2.out" },
      onComplete: () => {
        if (ScrollTrigger.getAll().length) ScrollTrigger.refresh();
      },
    });
    if (moving.length) {
      transition.fromTo(moving, { opacity: 0, y: 16 }, { opacity: 1, y: 0, clearProps: "opacity,transform" }, 0);
    }
    const soft = fading.filter((node) => !moving.includes(node));
    if (soft.length) {
      transition.fromTo(soft, { opacity: 0 }, { opacity: 1, clearProps: "opacity" }, 0);
    }

    return () => {
      transition.kill();
    };
  }, [pathname]);

  return <div ref={root}>{children}</div>;
}
