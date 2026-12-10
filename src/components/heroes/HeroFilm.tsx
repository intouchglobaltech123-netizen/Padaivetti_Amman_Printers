"use client";

import { useEffect, useRef } from "react";
import { heroFilms, type HeroFilmId } from "@/data/site";

/**
 * A muted, looping hero film. Plays only while on screen and stays on its
 * poster frame for visitors who prefer reduced motion.
 */
export function HeroFilm({
  film,
  className,
  decorative = true,
}: {
  film: HeroFilmId;
  className?: string;
  decorative?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const { src, poster, alt } = heroFilms[film];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.pause();
      return;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay
      preload="metadata"
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : alt}
    />
  );
}
