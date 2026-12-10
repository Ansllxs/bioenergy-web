"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";

export function HeroVideo({
  src = "/videos/bioenergy-hero.mp4",
  poster = "/images/hero-poster.webp",
}: { src?: string; poster?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const t = useTranslations("media");

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      const player = video.current;
      if (!player) return;
      if (preference.matches) player.pause();
      else void player.play().catch(() => {});
    };
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  return (
    <>
      <video
        ref={video}
        className="hero-media"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" className="video-control" aria-label={playing ? t("pauseHero") : t("playHero")} onClick={() => {
          if (video.current && !video.current.paused) video.current.pause();
          else void video.current?.play().catch(() => {});
        }}>
          {playing ? <Pause size={18} /> : <Play size={18} />}
      </button>
    </>
  );
}
