"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { heroFilms } from "@/data/site";
import { useHeroScroll } from "./HeroScroll";
import v from "./HeroVisual.module.css";
import styles from "./HeroVideo.module.css";

/** Caption that changes with the three scroll stages */
const captions = ["Offset & digital printing", "Diaries & corporate gifts", "Cards, stickers & brand kits"];

/**
 * Hero visual: an AI-generated film of the press at work (Google Flow / Veo),
 * framed like a print proof. It plays muted on loop, pauses when off-screen,
 * and drifts gently with the scroll stages.
 */
export function HeroVideo() {
  const { stage, active } = useHeroScroll();
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = video.current;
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

  const current = active ? stage : 0;

  return (
    <div className={`${v.visual} ${styles.visual}`}>
      <svg className={v.bands} viewBox="0 0 600 320" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
        {[
          [0, "#D6B45C"],
          [6, "#FFFFFF"],
          [11, "#1596B5"],
          [30, "#D10D25"],
          [44, "#071C43"],
        ].map(([o, c], i) => (
          <g key={c} transform={`translate(${(o as number) * 0.55} ${o})`}>
            <path
              className={v.band}
              style={{ "--d": `${0.3 + i * 0.09}s` } as React.CSSProperties}
              d="M600 30 C512 168 300 292 -10 322 L-10 420 L760 420 L760 30Z"
              fill={c as string}
            />
          </g>
        ))}
      </svg>

      <figure className={styles.frame}>
        <div className={styles.media}>
          <video
            ref={video}
            className={styles.video}
            src={heroFilms.press.src}
            poster={heroFilms.press.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="A printing press printing colourful sheets next to a navy diary and pen"
          />
          <span className={styles.shade} aria-hidden="true" />
        </div>

        <span className={styles.live}>
          <i aria-hidden="true" /> Now printing
        </span>

        <figcaption className={styles.caption}>
          <span className={styles.captionNo}>0{current + 1}</span>
          <span className={styles.captionStack}>
            {captions.map((c, i) => (
              <span key={c} data-on={i === current} aria-hidden={i !== current}>
                {c}
              </span>
            ))}
          </span>
        </figcaption>

        <span className={styles.strip} aria-hidden="true" />
      </figure>

      <div className={styles.proof} aria-hidden="true">
        <Image src="/images/work-radiant-card.jpg" alt="" fill sizes="160px" />
      </div>
    </div>
  );
}
