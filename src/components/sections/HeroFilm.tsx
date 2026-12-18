"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappWith } from "@/data/site";
import { HeroScroll, useHeroScroll } from "./HeroScroll";
import { TrustHighlights } from "./TrustHighlights";
import s from "./HeroFilm.module.css";

/**
 * A short film of our press, full screen, with everything centred over it.
 * One scroll = the film plays on to the next chapter and holds there:
 *   01 printed  – the press running
 *   02 finished – sheets stacked and cut
 *   03 yours    – the finished work on the table
 * On phones the film simply loops and the chapters follow it.
 */

const FILM = "/videos/pa-press.mp4";
const POSTER = "/videos/pa-press.jpg";

const CHAPTERS = [
  { no: "01", title: "Printed sharp.", line: "Offset and digital presses, true colour on every sheet.", end: 3.0 },
  { no: "02", title: "Finished clean.", line: "Stacked, trimmed and finished, ready to hand over.", end: 5.9 },
  { no: "03", title: "Made for you.", line: "Cards, calendars, gift boxes and bags that carry your brand.", end: 9.95 },
] as const;

const STARTS = [0, CHAPTERS[0].end, CHAPTERS[1].end];

function usePhone() {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 760px)");
    const on = () => setPhone(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return phone;
}

function Film() {
  const { active, stage } = useHeroScroll();
  const phone = usePhone();
  const video = useRef<HTMLVideoElement>(null);
  const [loopStage, setLoopStage] = useState(0);
  const current = phone ? loopStage : active ? stage : 0;
  const last = useRef(-1);

  // laptops: play on to the end of the chapter, then hold the frame
  useEffect(() => {
    const v = video.current;
    if (!v || phone) return;
    const ch = CHAPTERS[current];
    const prev = last.current;
    last.current = current;
    // going back up: start that chapter again from its beginning
    if (prev > current || prev === -1) v.currentTime = STARTS[current];
    const stop = () => {
      if (v.currentTime >= ch.end) {
        v.pause();
        v.currentTime = ch.end;
      }
    };
    v.addEventListener("timeupdate", stop);
    if (v.currentTime < ch.end) v.play().catch(() => {});
    return () => v.removeEventListener("timeupdate", stop);
  }, [current, phone]);

  // phones: the film loops and the chapter follows the time
  useEffect(() => {
    const v = video.current;
    if (!v || !phone) return;
    v.loop = true;
    v.play().catch(() => {});
    const on = () => {
      const t = v.currentTime;
      setLoopStage(t < CHAPTERS[0].end ? 0 : t < CHAPTERS[1].end ? 1 : 2);
    };
    v.addEventListener("timeupdate", on);
    return () => {
      v.removeEventListener("timeupdate", on);
      v.loop = false;
    };
  }, [phone]);

  const quote = whatsappWith(["Hello PA Printers, I'd like a quote.", "Item: ", "Quantity: ", "Size / paper: "].join("\n"));

  return (
    <section
      className={s.hero}
      id="top"
      aria-labelledby="top-title"
      data-stage={current}
      data-header-dark=""
      data-header-clear=""
    >
      <video
        ref={video}
        className={s.film}
        src={FILM}
        poster={POSTER}
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className={s.shade} aria-hidden="true" />

      <div className={s.center}>
        <p className={s.eyebrow}>PA Printers · Offset &amp; digital printing · Erode</p>
        <h1 id="top-title" className={s.title}>
          Printing that <em>leaves a mark.</em>
        </h1>

        <div className={s.chapters} aria-live="polite">
          {CHAPTERS.map((c, i) => (
            <p key={c.no} className={s.chapter} data-on={i === current} aria-hidden={i !== current}>
              <b>{c.no}</b>
              <span className={s.chTitle}>{c.title}</span>
              <span className={s.chLine}>{c.line}</span>
            </p>
          ))}
        </div>

        <div className={s.actions}>
          <a href={quote} className={`btn btn-primary ${s.cta}`} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} /> Get a quote
          </a>
          <a href="#work" className={`btn ${s.ghost}`}>
            See our work <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>

        <span className={s.progress} aria-hidden="true">
          {CHAPTERS.map((c, i) => (
            <i key={c.no} data-on={i <= current} />
          ))}
        </span>
      </div>

      <div className={s.trust}>
        <TrustHighlights tone="royal" />
      </div>
    </section>
  );
}

export function HeroFilm() {
  return (
    <HeroScroll solo under free>
      <Film />
    </HeroScroll>
  );
}
