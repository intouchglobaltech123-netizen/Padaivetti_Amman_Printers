"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { HeroScroll, useHeroScroll } from "@/components/sections/HeroScroll";
import { business, links } from "@/data/site";
import s from "./HeroFilmScroll.module.css";

/**
 * 00 · Film scroll — "From ink to impression".
 *
 * One continuous 10-second film fills the screen and is played chapter by
 * chapter with the scroll:
 *   scroll 1 → the ink becomes a printed sheet (Press)
 *   scroll 2 → the sheet becomes finished cards, diaries and gifts (Delivered)
 *   scroll 3 → the page carries on.
 * Scrolling back rewinds the film. The video is encoded with every frame as a
 * keyframe so rewinding is smooth.
 */

export const journeyFilm = {
  src: "/images/hero-journey.mp4",
  poster: "/images/hero-journey-poster.jpg",
};

/** where each chapter ends, in seconds */
const CHAPTER_END = [2.6, 7.0, 9.95];

const chapters = [
  {
    no: "01",
    label: "Ink",
    kicker: "PA Printers · Offset & Digital Printers",
    title: ["Every great print", "starts with a", "single drop."],
    accent: 2,
    lead: "Quality printing, delivered on time — precise colour on every job, printed in Erode.",
  },
  {
    no: "02",
    label: "Press",
    kicker: "Offset for bulk · Digital for short runs",
    title: ["Pressed to", "perfection,", "sheet by sheet."],
    accent: 1,
    lead: "Visiting cards, pamphlets, bill books, letterheads and stickers — every job checked before delivery.",
  },
  {
    no: "03",
    label: "Delivered",
    kicker: "Ready when you need it",
    title: ["Your brand,", "ready to", "hand over."],
    accent: 0,
    lead: "Diaries, gift sets, temple festival notices and vibhuti covers — on time, every time.",
  },
];

function Film({ id }: { id: string }) {
  const { active, stage, goToStage } = useHeroScroll();
  const current = active ? stage : 0;
  const video = useRef<HTMLVideoElement>(null);
  const root = useRef<HTMLElement>(null);
  const target = useRef(CHAPTER_END[0]);

  // play the film to the end of the current chapter (or rewind to it)
  useEffect(() => {
    target.current = CHAPTER_END[current];
    const v = video.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = 0;
    let cancelled = false;

    const show = () => root.current?.style.setProperty("--t", String(Math.min(1, v.currentTime / CHAPTER_END[2])));

    const seekTo = (to: number) => {
      // rewind (or forward when autoplay is blocked) by stepping the playhead
      const step = (now: number) => {
        if (cancelled) return;
        const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
        last = now;
        const dir = Math.sign(to - v.currentTime);
        const next = v.currentTime + dir * dt * 1.8;
        const done = dir === 0 || (dir > 0 ? next >= to : next <= to);
        v.currentTime = done ? to : next;
        show();
        if (!done) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    const go = () => {
      const to = target.current;
      if (reduce) {
        v.currentTime = to;
        show();
        return;
      }
      if (to > v.currentTime + 0.04) {
        v.playbackRate = 1;
        v.play()
          .then(() => {
            const watch = () => {
              if (cancelled) return;
              show();
              if (v.currentTime >= to - 0.02 || v.ended) {
                v.pause();
                v.currentTime = to;
                show();
              } else raf = requestAnimationFrame(watch);
            };
            raf = requestAnimationFrame(watch);
          })
          .catch(() => seekTo(to));
      } else if (to < v.currentTime - 0.04) {
        v.pause();
        seekTo(to);
      }
    };

    if (v.readyState >= 2) go();
    else v.addEventListener("loadeddata", go, { once: true });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      v.removeEventListener("loadeddata", go);
    };
  }, [current]);

  return (
    <section ref={root} className={s.hero} id={id} aria-labelledby={`${id}-title`} data-chapter={current}>
      <div className={s.stage} aria-hidden="true">
        <video
          ref={video}
          className={s.video}
          src={journeyFilm.src}
          poster={journeyFilm.poster}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
        />
      </div>
      <span className={s.shade} aria-hidden="true" />
      <span className={s.grain} aria-hidden="true" />

      <div className={`container ${s.inner}`}>
        <div className={s.copy}>
          <h1 id={`${id}-title`} className="sr-only">
            {business.name} — offset &amp; digital printing in Erode
          </h1>
          {chapters.map((c, i) => (
            <div key={c.no} className={s.chapter} data-on={i === current} aria-hidden={i !== current}>
              <p className={s.kicker}>
                <span className={s.kickerNo}>{c.no}</span>
                {c.kicker}
              </p>
              <p className={s.title}>
                {c.title.map((line, j) => (
                  <span key={line} className={s.line} style={{ "--j": j } as React.CSSProperties}>
                    <span className={j === c.accent ? s.gold : undefined}>{line}</span>
                  </span>
                ))}
              </p>
              <p className={s.lead}>{c.lead}</p>
            </div>
          ))}

          <div className={s.actions}>
            <a href="#products" className="btn btn-primary">
              View Our Products <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={links.whatsapp} className={`btn ${s.ghost}`} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} />
              <span>
                <span className={s.waLong}>Enquire on </span>WhatsApp
              </span>
            </a>
          </div>
        </div>

        <div className={s.big} aria-hidden="true">
          {chapters.map((c, i) => (
            <span key={c.no} data-on={i === current}>
              {c.no}
            </span>
          ))}
        </div>
      </div>

      {/* film timeline: the playhead follows the video */}
      <nav className={s.timeline} aria-label="Hero chapters">
        <div className="container">
          <div className={s.track}>
            <span className={s.fill} />
            {chapters.map((c, i) => (
              <button
                key={c.no}
                type="button"
                className={s.mark}
                data-state={i < current ? "done" : i === current ? "current" : "next"}
                aria-current={i === current ? "step" : undefined}
                onClick={() => goToStage(i)}
              >
                <span className={s.dot} />
                <span className={s.markLabel}>
                  <b>{c.no}</b> {c.label}
                </span>
              </button>
            ))}
          </div>
          <span className={s.hint} data-hidden={current === 2}>
            Scroll to continue
          </span>
        </div>
      </nav>
    </section>
  );
}

export function HeroFilmScroll({ id = "top" }: { id?: string }) {
  return (
    <HeroScroll solo>
      <Film id={id} />
    </HeroScroll>
  );
}
