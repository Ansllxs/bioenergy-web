"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";

export function ProjectVideo({ src, poster, title }: { src: string; poster: string; title: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const manuallyPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const t = useTranslations("media");

  useEffect(() => {
    const element = frame.current;
    const player = video.current;
    if (!element || !player || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    function syncPlayback() {
      if (!player) return;
      if (!inView || document.hidden || motion.matches) player.pause();
      else if (!manuallyPaused.current) void player.play().catch(() => {});
    }

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= 0.5;
      syncPlayback();
    }, { threshold: 0.5 });
    visibilityObserver.observe(element);
    motion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      visibilityObserver.disconnect();
      motion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      player.pause();
    };
  }, []);

  function togglePlayback() {
    const player = video.current;
    if (!player) return;
    if (player.paused) {
      manuallyPaused.current = false;
      void player.play().catch(() => {});
    } else {
      manuallyPaused.current = true;
      player.pause();
    }
  }

  return (
    <div className="project-video" ref={frame}>
      <video
        ref={video}
        src={src}
        poster={poster}
        aria-label={title}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      {!failed && (
        <button className="project-video-control" type="button" onClick={togglePlayback} aria-label={`${playing ? t("pause") : t("play")} ${title}`}>
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
      )}
      {failed && <p className="project-video-error" role="status">{t("failed")}</p>}
    </div>
  );
}
