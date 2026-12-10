"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ScrollReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");

    const observer = new IntersectionObserver(([entry]) => {
      const boundary = entry.rootBounds?.bottom ?? window.innerHeight;
      const below = !entry.isIntersecting && entry.boundingClientRect.top >= boundary;
      element.dataset.reveal = below && !element.contains(document.activeElement) ? "pending" : "visible";
    }, { rootMargin: "0px 0px -12% 0px" });

    function showOnFocus() {
      if (element) element.dataset.reveal = "visible";
    }

    function syncObservation() {
      if (!element) return;
      observer.disconnect();
      delete element.dataset.reveal;
      if (!preference.matches) observer.observe(element);
    }

    syncObservation();
    element.addEventListener("focusin", showOnFocus);
    preference.addEventListener("change", syncObservation);

    return () => {
      observer.disconnect();
      element.removeEventListener("focusin", showOnFocus);
      preference.removeEventListener("change", syncObservation);
      delete element.dataset.reveal;
    };
  }, []);

  return <div className={className} ref={ref}>{children}</div>;
}
