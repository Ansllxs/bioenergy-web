"use client";

import { useEffect, useRef } from "react";
import styles from "./animated-number.module.css";

const metricPattern = /^([^0-9]*)([0-9]+)(?:,([0-9]+))?([^0-9]*)$/;
const duration = 1050;

export function AnimatedNumber({ value }: { value: string }) {
  const display = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const output = display.current;
    const metric = value.match(metricPattern);
    if (!output || !metric || !("IntersectionObserver" in window)) return;

    const [, prefix, integer, fraction = "", suffix] = metric;
    const target = Number(fraction ? `${integer}.${fraction}` : integer);
    const formatter = new Intl.NumberFormat("es-CR", {
      useGrouping: false,
      minimumFractionDigits: fraction.length,
      maximumFractionDigits: fraction.length,
    });
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();

      function update(now: number) {
        if (!output) return;
        const progress = Math.min((now - start) / duration, 1);
        if (progress === 1) {
          output.textContent = value;
          return;
        }
        const eased = 1 - (1 - progress) ** 3;
        output.textContent = `${prefix}${formatter.format(target * eased)}${suffix}`;
        frame = requestAnimationFrame(update);
      }

      frame = requestAnimationFrame(update);
    }, { threshold: 0.45 });

    function finishIfReduced() {
      if (!output || !motion.matches) return;
      observer.disconnect();
      cancelAnimationFrame(frame);
      output.textContent = value;
    }

    observer.observe(output);
    motion.addEventListener("change", finishIfReduced);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", finishIfReduced);
      output.textContent = value;
    };
  }, [value]);

  return (
    <span className={styles.metric}>
      <span className="sr-only">{value}</span>
      <span className={styles.reserved} aria-hidden="true">{value}</span>
      <span className={styles.display} ref={display} aria-hidden="true">{value}</span>
    </span>
  );
}
