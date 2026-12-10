"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ScrollReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.dataset.reveal = "visible";
        observer.disconnect();
      }
    }, { rootMargin: "0px 0px -44px 0px" });

    function revealOnFocus() {
      if (!element) return;
      element.dataset.reveal = "visible";
      observer.disconnect();
    }

    function respectPreference() {
      if (preference.matches) revealOnFocus();
    }

    if (!preference.matches && element.getBoundingClientRect().top > window.innerHeight) {
      element.dataset.reveal = "pending";
      observer.observe(element);
    }

    element.addEventListener("focusin", revealOnFocus);
    preference.addEventListener("change", respectPreference);
    return () => {
      observer.disconnect();
      element.removeEventListener("focusin", revealOnFocus);
      preference.removeEventListener("change", respectPreference);
      delete element.dataset.reveal;
    };
  }, []);

  return <div className={className} ref={ref}>{children}</div>;
}
