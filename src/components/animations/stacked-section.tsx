"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./stacked-section.module.css";

const STACK = "(min-width: 48rem)";

type StackedSectionProps = {
  children: ReactNode;
  className?: string;
  zIndex: number;
  overHero?: boolean;
  cover?: boolean;
  hold?: boolean;
};

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function coverTarget(wrapper: HTMLElement) {
  const next = wrapper.nextElementSibling;
  if (next instanceof HTMLElement && next.dataset.stackCover === "true") return next;
  if (next) return null;
  const footer = document.querySelector("footer");
  if (footer instanceof HTMLElement && footer.dataset.stackCover === "true") return footer;
  return null;
}

function headerOffset() {
  const header = [...document.querySelectorAll<HTMLElement>(".site-header")].find((node) => {
    return getComputedStyle(node).display !== "none" && node.getClientRects().length > 0;
  });
  return header ? Math.round(header.getBoundingClientRect().bottom) : 0;
}

function useStackedHold(active: boolean, overHero: boolean) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const node = sectionRef.current;
    const spacer = spacerRef.current;
    const wrapper = node?.parentElement;
    if (!node || !spacer || !wrapper || !active) return;

    const apply = () => {
      const next = coverTarget(wrapper);
      const stack = window.matchMedia(STACK).matches;
      const track = overHero ? wrapper.previousElementSibling : null;

      if (!stack || prefersReducedMotion()) {
        node.style.top = "";
        node.style.paddingTop = "";
        spacer.style.height = "";
        if (overHero) wrapper.style.marginTop = "";
        if (track instanceof HTMLElement && track.dataset.heroTrack === "true") track.style.height = "";
        if (next) next.style.marginTop = "";
        return;
      }

      if (overHero && track instanceof HTMLElement && track.dataset.heroTrack === "true") {
        const hero = track.querySelector<HTMLElement>(".home-hero");
        const heroHeight = hero?.offsetHeight ?? 0;
        if (heroHeight > 0) {
          track.style.height = `${heroHeight * 2}px`;
          wrapper.style.marginTop = `-${heroHeight}px`;
        }
      }

      const offset = headerOffset();
      if (overHero) node.style.paddingTop = offset ? `${offset}px` : "";
      const height = node.offsetHeight;
      const stickyTop = Math.min(0, window.innerHeight - height);
      const viewportRoom = window.innerHeight;
      const incoming = next?.offsetHeight ?? viewportRoom;
      const reveal = Math.max(0, Math.round(Math.min(height, viewportRoom, incoming)));

      node.style.top = `${Math.round(stickyTop)}px`;
      spacer.style.height = `${reveal}px`;
      if (next) next.style.marginTop = reveal ? `-${reveal}px` : "";
    };

    const onResize = () => {
      apply();
      if (ScrollTrigger.getAll().length) ScrollTrigger.refresh();
    };

    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(node);
    if (overHero) {
      const hero = wrapper.previousElementSibling?.querySelector(".home-hero");
      if (hero) observer.observe(hero);
    }
    const header = document.querySelector(".site-header");
    if (header) observer.observe(header);
    window.addEventListener("resize", onResize);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      node.style.top = "";
      node.style.paddingTop = "";
      spacer.style.height = "";
      if (overHero) wrapper.style.marginTop = "";
      const track = overHero ? wrapper.previousElementSibling : null;
      if (track instanceof HTMLElement && track.dataset.heroTrack === "true") track.style.height = "";
      const next = coverTarget(wrapper);
      if (next) next.style.marginTop = "";
    };
  }, [active, overHero]);

  return { sectionRef, spacerRef };
}

function useMobileRise(active: boolean) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const node = wrapperRef.current;
    if (!node || !active) return;

    let observer: IntersectionObserver | null = null;

    const apply = () => {
      observer?.disconnect();
      observer = null;
      const reduce = prefersReducedMotion();
      const wide = window.matchMedia(STACK).matches;
      if (reduce || wide) {
        node.style.opacity = "";
        node.style.transform = "";
        node.style.transition = "";
        return;
      }

      node.style.opacity = "0";
      node.style.transform = "translateY(1.25rem)";
      node.style.transition = "opacity 700ms ease, transform 700ms ease";
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return;
          node.style.opacity = "1";
          node.style.transform = "none";
          observer?.disconnect();
          observer = null;
        },
        { threshold: 0.01 },
      );
      observer.observe(node);
    };

    apply();
    const reduceMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wideMedia = window.matchMedia(STACK);
    reduceMedia.addEventListener("change", apply);
    wideMedia.addEventListener("change", apply);
    return () => {
      observer?.disconnect();
      reduceMedia.removeEventListener("change", apply);
      wideMedia.removeEventListener("change", apply);
      node.style.opacity = "";
      node.style.transform = "";
      node.style.transition = "";
    };
  }, [active]);

  return wrapperRef;
}

export function StackedSection({
  children,
  className,
  zIndex,
  overHero = false,
  cover = false,
  hold = false,
}: StackedSectionProps) {
  const pin = hold;
  const { sectionRef, spacerRef } = useStackedHold(pin, overHero);
  const wrapperRef = useMobileRise(true);

  return (
    <div
      ref={wrapperRef}
      className={styles.wrapper}
      data-stack-cover={cover ? "true" : undefined}
      style={{ zIndex }}
    >
      <div ref={sectionRef} className={`${pin ? styles.pin : ""} ${className ?? ""}`.trim()}>
        {children}
      </div>
      {pin ? <div ref={spacerRef} aria-hidden="true" className={styles.spacer} /> : null}
    </div>
  );
}
