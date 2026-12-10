"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./brand-technologies.module.css";

gsap.registerPlugin(ScrollTrigger);

type Brand = { name: string; src?: string; width: number; height: number };
type GroupId = "inverters" | "storage" | "pumping" | "generation";

const groups: { id: GroupId; brands: Brand[] }[] = [
  {
    id: "inverters",
    brands: [
      { name: "Sol-Ark", src: "/logos/brands/sol-ark.png", width: 144, height: 40 },
      { name: "Megarevo", src: "/logos/brands/megarevo.png", width: 127, height: 57 },
      { name: "LuxpowerTek", src: "/logos/brands/luxpowertek.webp", width: 1030, height: 186 },
      { name: "Fortress Power", src: "/logos/brands/fortress-power.webp", width: 976, height: 400 },
      { name: "Phocos", src: "/logos/brands/phocos.svg", width: 226, height: 66 },
    ],
  },
  {
    id: "storage",
    brands: [
      { name: "Pytes", src: "/logos/brands/pytes.svg", width: 139, height: 36 },
      { name: "Soluna", src: "/logos/brands/soluna.png", width: 642, height: 93 },
      { name: "Eastman", width: 120, height: 36 },
    ],
  },
  {
    id: "pumping",
    brands: [{ name: "SAMKING", src: "/logos/brands/samking.svg", width: 56, height: 40 }],
  },
  {
    id: "generation",
    brands: [{ name: "GH Power", src: "/logos/brands/gh-power.webp", width: 323, height: 107 }],
  },
];

function finishOnFocus(target: Element, animation: gsap.core.Animation) {
  const finish = () => animation.progress(1, false);
  target.addEventListener("focusin", finish);
  return () => target.removeEventListener("focusin", finish);
}

export function BrandTechnologies({
  eyebrow,
  title,
  emphasis,
  body,
  labels,
}: {
  eyebrow: string;
  title: string;
  emphasis: string;
  body: string;
  labels: Record<GroupId, string>;
}) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const cleanups: Array<() => void> = [];
      const context = gsap.context(() => {
        const intro = element.querySelector<HTMLElement>("[data-brands-intro]");
        if (intro) {
          const reveal = gsap.from(intro.children, {
            y: 16,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: { trigger: intro, start: "top 84%", once: true },
          });
          cleanups.push(finishOnFocus(intro, reveal));
        }

        gsap.utils.toArray<HTMLElement>("[data-brand-group]", element).forEach((group) => {
          const label = group.querySelector("h3");
          const marks = group.querySelectorAll("[data-brand-mark]");
          const reveal = gsap.timeline({
            scrollTrigger: { trigger: group, start: "top 86%", once: true },
          });
          if (label) reveal.from(label, { y: 12, opacity: 0, duration: 0.5, ease: "power2.out" }, 0);
          if (marks.length) reveal.from(marks, { y: 8, opacity: 0, duration: 0.45, stagger: 0.06, ease: "power2.out" }, 0.06);
          cleanups.push(finishOnFocus(group, reveal));
        });
      }, element);

      return () => {
        cleanups.forEach((cleanup) => cleanup());
        context.revert();
      };
    });

    return () => motion.revert();
  }, []);

  return (
    <section ref={root} className={`band ${styles.brands}`} aria-labelledby="marcas">
      <div className="shell">
        <div className={styles.intro} data-brands-intro>
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="marcas">{title} <em>{emphasis}</em></h2>
          <p>{body}</p>
        </div>
        <div className={styles.groups}>
          {groups.map((group) => (
            <div className={styles.group} data-brand-group key={group.id}>
              <h3>{labels[group.id]}</h3>
              <ul className={styles.marks}>
                {group.brands.map((brand) => (
                  <li key={brand.name} data-brand-mark>
                    {brand.src ? (
                      // Official SVG and raster files stay unprocessed so their proportions and colors remain intact.
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={brand.src} alt={brand.name} width={brand.width} height={brand.height} />
                    ) : (
                      <span className={styles.name}>{brand.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
