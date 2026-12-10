"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Clock, Phone, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { business, heroFilms } from "@/data/site";
import styles from "./HeroCinema.module.css";

/**
 * Full-screen cinematic banner (paint-brand style): three AI-generated films
 * (Google Flow / Veo) rotate behind big headlines, with brand colour chips,
 * progress bars, arrows and a quick-action bar.
 */

type Slide = {
  video: string;
  poster: string;
  eyebrow: string;
  title: [string, string];
  lead: string;
  cta: { label: string; href: string };
  chips: { name: string; color: string }[];
};

const slides: Slide[] = [
  {
    video: heroFilms.press.src,
    poster: heroFilms.press.poster,
    eyebrow: "Offset & digital printing",
    title: ["Print that makes", "your brand stand out."],
    lead: "Quality printing, fast and friendly. Est. 2025, Erode.",
    cta: { label: "Explore Our Work", href: "#work" },
    chips: [
      { name: "Navy", color: "#071C43" },
      { name: "Red", color: "#D10D25" },
      { name: "Teal", color: "#1596B5" },
      { name: "Gold", color: "#D6B45C" },
    ],
  },
  {
    video: heroFilms.gift.src,
    poster: heroFilms.gift.poster,
    eyebrow: "Undated diaries · Corporate gifts",
    title: ["Gifts that carry", "your logo."],
    lead: "Diaries valid 2027–2029 with branded pens and keychains.",
    cta: { label: "See the Diaries", href: "#diaries" },
    chips: [
      { name: "Leather", color: "#0B2250" },
      { name: "Foil", color: "#C9A24A" },
      { name: "Tan", color: "#8A5A33" },
      { name: "Satin", color: "#E9E2D2" },
    ],
  },
  {
    video: heroFilms.cards.src,
    poster: heroFilms.cards.poster,
    eyebrow: "Visiting cards · Stationery",
    title: ["Cards people", "keep."],
    lead: "Foil, edge colour and premium stocks that make a first impression.",
    cta: { label: "Start an Order", href: "#order" },
    chips: [
      { name: "Crimson", color: "#B0122A" },
      { name: "Gold edge", color: "#D6B45C" },
      { name: "Velvet", color: "#0A1530" },
      { name: "Foil teal", color: "#46B7C2" },
    ],
  },
];

const DURATION = 8000;

export function HeroCinema({ id = "top" }: { id?: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(false);
  const root = useRef<HTMLElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // autoplay the slides
  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), DURATION);
    return () => window.clearTimeout(id);
  }, [index, paused, reduce]);

  // only the visible film plays
  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === index && !reduce) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else v.pause();
    });
  }, [index, reduce]);

  // pause everything when the banner is off-screen, and add a light scroll parallax
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setPaused(!e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / el.offsetHeight));
        el.style.setProperty("--sp", p.toFixed(3));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const go = useCallback((d: number) => setIndex((i) => (i + d + slides.length) % slides.length), []);

  const slide = slides[index];

  return (
    <section
      ref={root}
      className={styles.hero}
      id={id}
      aria-roledescription="carousel"
      aria-label="PA Printers highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* films */}
      <div className={styles.media} aria-hidden="true">
        {slides.map((s, i) => (
          <video
            key={s.video}
            ref={(n) => {
              videos.current[i] = n;
            }}
            className={styles.video}
            data-on={i === index}
            src={s.video}
            poster={s.poster}
            muted
            loop
            playsInline
            preload={i === 0 ? "auto" : "metadata"}
          />
        ))}
        <span className={styles.shade} />
        <span className={styles.grain} />
      </div>

      <div className={styles.inner}>
        {/* copy (re-keyed so the words rise again on every slide) */}
        <div className={styles.copy} key={index} aria-live="polite">
          <p className={styles.eyebrow}>
            <span className={styles.dot} />
            {slide.eyebrow}
          </p>
          <h1 className={styles.title}>
            <span className={styles.line}>
              <span>{slide.title[0]}</span>
            </span>
            <span className={`${styles.line} ${styles.accent}`}>
              <span>{slide.title[1]}</span>
            </span>
          </h1>
          <p className={styles.lead}>{slide.lead}</p>
          <div className={styles.actions}>
            <a href={slide.cta.href} className={styles.primary}>
              {slide.cta.label} <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#order" className={styles.ghost}>
              Get a Quote
            </a>
          </div>

          <ul className={styles.chips} aria-label="Colours in this shot">
            {slide.chips.map((c, i) => (
              <li key={c.name} style={{ "--c": c.color, "--k": i } as React.CSSProperties}>
                <i />
                {c.name}
              </li>
            ))}
          </ul>
        </div>

        {/* controls */}
        <div className={styles.controls}>
          <div className={styles.bars} role="tablist" aria-label="Choose a slide">
            {slides.map((s, i) => (
              <button
                key={s.video}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={s.eyebrow}
                className={styles.bar}
                data-state={i < index ? "done" : i === index ? "on" : "off"}
                data-paused={paused || reduce}
                onClick={() => setIndex(i)}
                style={{ "--dur": `${DURATION}ms` } as React.CSSProperties}
              >
                <span className={styles.barLabel}>
                  0{i + 1} <b>{s.eyebrow.split(" ·")[0].split(" &")[0]}</b>
                </span>
                <span className={styles.barTrack}>
                  <span />
                </span>
              </button>
            ))}
          </div>
          <div className={styles.arrows}>
            <span className={styles.count}>
              <b>0{index + 1}</b> / 0{slides.length}
            </span>
            <button type="button" className={styles.arrow} onClick={() => go(-1)} aria-label="Previous slide">
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" className={styles.arrow} onClick={() => go(1)} aria-label="Next slide">
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* quick-action bar */}
      <nav className={styles.quick} aria-label="Quick actions">
        <a href="#order" className={styles.quickItem}>
          <span className={styles.quickIcon} data-tone="red">
            <Send size={18} aria-hidden="true" />
          </span>
          <span>
            <b>Get a quote</b>
            <small>Reply within a day</small>
          </span>
        </a>
        <a href={`tel:${business.phoneE164}`} className={styles.quickItem}>
          <span className={styles.quickIcon} data-tone="navy">
            <Phone size={18} aria-hidden="true" />
          </span>
          <span>
            <b>Call us</b>
            <small>{business.phoneDisplay}</small>
          </span>
        </a>
        <a
          href={`https://wa.me/${business.whatsappNumber}`}
          className={styles.quickItem}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className={styles.quickIcon} data-tone="green">
            <WhatsAppIcon size={18} />
          </span>
          <span>
            <b>WhatsApp</b>
            <small>Send your design</small>
          </span>
        </a>
        <div className={styles.quickItem}>
          <span className={styles.quickIcon} data-tone="gold">
            <Clock size={18} aria-hidden="true" />
          </span>
          <span>
            <b>Open today</b>
            <small>{business.hoursShort}</small>
          </span>
        </div>
      </nav>
    </section>
  );
}
