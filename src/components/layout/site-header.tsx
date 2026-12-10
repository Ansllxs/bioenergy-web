"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { StartProject } from "@/components/assistant/project-assistant";

const navigation = [
  { href: "/", label: "Inicio" },
  { href: "/projects", label: "Casos de éxito" },
  { href: "/about", label: "Sobre nosotros" },
  { href: "/contact", label: "Contacto" },
];

type IndicatorPlace = { x: number; y: number; width: number };

let lastIndicator: IndicatorPlace | null = null;

function routeHref(pathname: string) {
  if (pathname === "/") return "/";
  return navigation.find((item) => item.href !== "/" && (pathname === item.href || pathname.startsWith(`${item.href}/`)))?.href;
}

function measure(link: HTMLAnchorElement): IndicatorPlace {
  return {
    x: link.offsetLeft,
    y: link.offsetTop + link.offsetHeight - 5,
    width: link.offsetWidth,
  };
}

function samePlace(a: IndicatorPlace, b: IndicatorPlace) {
  return Math.abs(a.x - b.x) < 0.5 && Math.abs(a.y - b.y) < 0.5 && Math.abs(a.width - b.width) < 0.5;
}

function shown(element: HTMLElement) {
  return element.getClientRects().length > 0;
}

export function SiteHeader({ active }: { active?: string }) {
  const pathname = usePathname();
  const current = routeHref(pathname) ?? active;
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const nav = navRef.current;
    const indicator = indicatorRef.current;
    if (!nav || !indicator) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let target: IndicatorPlace | null = null;

    const place = (next: IndicatorPlace, animate: boolean) => {
      target = next;
      const from = lastIndicator;
      const motion = animate && !reduced && from !== null && !samePlace(from, next);
      gsap.killTweensOf(indicator);
      if (!motion) {
        gsap.set(indicator, { ...next, autoAlpha: 1 });
        lastIndicator = next;
        return;
      }
      gsap.set(indicator, { ...from, autoAlpha: 1 });
      gsap.to(indicator, {
        x: next.x,
        y: next.y,
        width: next.width,
        duration: 0.45,
        ease: "power3.out",
        overwrite: true,
        onUpdate: () => {
          if (!shown(nav)) return;
          lastIndicator = {
            x: Number(gsap.getProperty(indicator, "x")),
            y: Number(gsap.getProperty(indicator, "y")),
            width: Number(gsap.getProperty(indicator, "width")),
          };
        },
        onComplete: () => {
          lastIndicator = next;
        },
      });
    };

    const sync = (animate: boolean) => {
      if (!shown(nav)) return;
      const link = nav.querySelector<HTMLAnchorElement>('a[aria-current="page"]');
      if (!link || link.offsetWidth === 0) return;
      const next = measure(link);
      if (target && samePlace(target, next)) return;
      nav.dataset.indicator = "ready";
      place(next, animate);
    };

    sync(true);

    const observer = new ResizeObserver(() => sync(false));
    observer.observe(nav);
    nav.querySelectorAll("a").forEach((anchor) => observer.observe(anchor));

    return () => {
      observer.disconnect();
      if (shown(indicator) && Number(gsap.getProperty(indicator, "opacity")) > 0) {
        const width = Number(gsap.getProperty(indicator, "width"));
        if (width > 0) {
          lastIndicator = {
            x: Number(gsap.getProperty(indicator, "x")),
            y: Number(gsap.getProperty(indicator, "y")),
            width,
          };
        }
      }
      gsap.killTweensOf(indicator);
    };
  }, [current]);

  return (
    <header className="site-header">
      <Link href="/" aria-label="Bioenergy, inicio">
        <Image src="/logos/bioenergy.png" alt="Bioenergy Soluciones de Energía Solar" width={185} height={61} priority />
      </Link>
      <nav ref={navRef} aria-label="Navegación principal">
        {navigation.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={current === href ? "page" : undefined}>{label}</Link>
        ))}
        <span ref={indicatorRef} className="nav-indicator" aria-hidden="true" />
      </nav>
      <StartProject className="button button-paper header-cta">Cotizar proyecto <ArrowRight size={18} /></StartProject>
    </header>
  );
}
