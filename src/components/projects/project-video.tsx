"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";

type Slot = {
  ratio: number;
  manual: "play" | "pause" | null;
  play: () => void;
  pause: () => void;
};

const slots = new Set<Slot>();
let active: Slot | null = null;

function chooseVideo() {
  let next: Slot | null = null;
  for (const slot of slots) {
    if (slot.manual === "play") {
      next = slot;
      break;
    }
    if (slot.manual === "pause" || slot.ratio < 0.5) continue;
    if (!next || slot.ratio > next.ratio) next = slot;
  }
  if (next !== active) active?.pause();
  active = next;
  next?.play();
}

export function ProjectVideo({ src, poster, title }: { src: string; poster: string; title: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const slotRef = useRef<Slot | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const t = useTranslations("media");

  useEffect(() => {
    const element = frame.current;
    const player = video.current;
    if (!element || !player || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const slot: Slot = {
      ratio: 0,
      manual: null,
      play: () => { void player.play().catch(() => {}); },
      pause: () => { player.pause(); },
    };
    slotRef.current = slot;
    slots.add(slot);
    let seen = 0;

    function sync(entry?: IntersectionObserverEntry) {
      if (entry) seen = entry.isIntersecting ? entry.intersectionRatio : 0;
      const visible = seen >= 0.5 && !document.hidden && !motion.matches;
      if (!visible && slot.manual === "play") slot.manual = null;
      slot.ratio = visible && slot.manual !== "pause" ? seen : 0;
      chooseVideo();
    }

    const visibilityObserver = new IntersectionObserver(([entry]) => sync(entry), { threshold: [0, 0.5, 1] });
    visibilityObserver.observe(element);
    const onChange = () => sync();
    motion.addEventListener("change", onChange);
    document.addEventListener("visibilitychange", onChange);

    return () => {
      visibilityObserver.disconnect();
      motion.removeEventListener("change", onChange);
      document.removeEventListener("visibilitychange", onChange);
      slots.delete(slot);
      if (active === slot) active = null;
      slotRef.current = null;
      player.pause();
      chooseVideo();
    };
  }, []);

  function togglePlayback() {
    const player = video.current;
    const slot = slotRef.current;
    if (!player || !slot) return;
    if (player.paused) {
      for (const other of slots) if (other !== slot && other.manual === "play") other.manual = null;
      slot.manual = "play";
      slot.ratio = 1;
    } else {
      slot.manual = "pause";
      slot.ratio = 0;
    }
    chooseVideo();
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
