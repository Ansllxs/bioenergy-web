"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { useLocale, useTranslations } from "next-intl";
import { StartProject } from "@/components/assistant/project-assistant";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { Link, usePathname } from "@/i18n/navigation";

const navigation = [
  { href: "/", key: "home" },
  { href: "/projects", key: "projects" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

type IndicatorPlace = { x: number; y: number; width: number; height: number };
type Tone = "dark" | "light";

let lastIndicator: IndicatorPlace | null = null;

function routeHref(pathname: string) {
  if (pathname === "/") return "/";
  return navigation.find((item) => item.href !== "/" && (pathname === item.href || pathname.startsWith(`${item.href}/`)))?.href;
}

function measure(link: HTMLAnchorElement): IndicatorPlace {
  return {
    x: link.offsetLeft,
    y: link.offsetTop,
    width: link.offsetWidth,
    height: link.offsetHeight,
  };
}

function samePlace(a: IndicatorPlace, b: IndicatorPlace) {
  return Math.abs(a.x - b.x) < 0.5 && Math.abs(a.y - b.y) < 0.5 && Math.abs(a.width - b.width) < 0.5 && Math.abs(a.height - b.height) < 0.5;
}

function shown(element: HTMLElement) {
  return element.getClientRects().length > 0;
}

function luminance(color: string) {
  const channels = color.match(/[\d.]+/g);
  if (!channels || channels.length < 3) return 0;
  const [red, green, blue] = channels.slice(0, 3).map((channel) => Number(channel) / 255);
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function toneAt(x: number, y: number, header: HTMLElement): Tone {
  const stack = document.elementsFromPoint(x, y);
  for (const node of stack) {
    if (!(node instanceof Element) || header.contains(node)) continue;
    if (node.closest(".assistant-dialog, .assistant-trigger")) continue;
    if (node instanceof HTMLImageElement || node instanceof HTMLVideoElement) return "dark";
    const region = node.closest("section, footer");
    if (!(region instanceof HTMLElement)) return "light";
    if (region.matches(".hero, .band-dark, .band-olive, .site-footer, .site-credit")) return "dark";
    return luminance(getComputedStyle(region).color) > 0.62 ? "dark" : "light";
  }
  return "light";
}

function readTone(header: HTMLElement): Tone {
  const rect = header.getBoundingClientRect();
  const y = Math.min(window.innerHeight - 1, Math.max(0, rect.top + rect.height * 0.55));
  const samples = [0.22, 0.5, 0.78].map((ratio) => {
    const x = Math.min(window.innerWidth - 1, Math.max(0, rect.left + rect.width * ratio));
    return toneAt(x, y, header);
  });
  return samples.filter((tone) => tone === "dark").length >= 2 ? "dark" : "light";
}

export function SiteHeader({ active }: { active?: string }) {
  const pathname = usePathname() || "/";
  const locale = useLocale();
  const t = useTranslations("nav");
  const current = routeHref(pathname) ?? active;
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const [mounted, setMounted] = useState(false);
  const [tone, setTone] = useState<Tone>("dark");

  useEffect(() => {
    setMounted(true);
  }, []);

  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    let frame = 0;
    let hold = 0;
    let applied: Tone = header.dataset.tone === "light" ? "light" : "dark";

    const publish = (next: Tone) => {
      applied = next;
      setTone((currentTone) => (currentTone === next ? currentTone : next));
    };

    const sample = () => {
      frame = 0;
      if (!header.isConnected) return;
      const next = readTone(header);
      if (next === applied) {
        window.clearTimeout(hold);
        hold = 0;
        return;
      }
      window.clearTimeout(hold);
      hold = window.setTimeout(() => {
        hold = 0;
        if (!header.isConnected) return;
        const stable = readTone(header);
        if (stable === next) publish(stable);
      }, 70);
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(sample);
    };

    publish(readTone(header));
    window.addEventListener("scroll", schedule, { passive: true, capture: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(header);
    return () => {
      window.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      window.clearTimeout(hold);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [mounted, pathname]);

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
        height: next.height,
        duration: 0.45,
        ease: "power3.out",
        overwrite: true,
        onUpdate: () => {
          if (!shown(nav)) return;
          lastIndicator = {
            x: Number(gsap.getProperty(indicator, "x")),
            y: Number(gsap.getProperty(indicator, "y")),
            width: Number(gsap.getProperty(indicator, "width")),
            height: Number(gsap.getProperty(indicator, "height")),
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
        const height = Number(gsap.getProperty(indicator, "height"));
        if (width > 0 && height > 0) {
          lastIndicator = {
            x: Number(gsap.getProperty(indicator, "x")),
            y: Number(gsap.getProperty(indicator, "y")),
            width,
            height,
          };
        }
      }
      gsap.killTweensOf(indicator);
    };
  }, [current, locale, mounted]);

  const bar = (
    <header ref={headerRef} className="site-header" data-tone={tone}>
      <Link href="/" aria-label={t("homeLabel")}>
        <Image src="/logos/bioenergy.png" alt={t("logoAlt")} width={185} height={61} priority />
      </Link>
      <nav ref={navRef} aria-label={t("primary")}>
        {navigation.map(({ href, key }) => (
          <Link key={href} href={href} aria-current={current === href ? "page" : undefined}>{t(key)}</Link>
        ))}
        <span ref={indicatorRef} className="nav-indicator" aria-hidden="true" />
      </nav>
      <div className="header-actions">
        <LanguageSwitcher />
        <StartProject className="button button-paper header-cta">{t("quote")} <ArrowRight size={16} /></StartProject>
      </div>
    </header>
  );

  if (mounted) return createPortal(bar, document.body);
  return bar;
}
