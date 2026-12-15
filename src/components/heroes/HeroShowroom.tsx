"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { HeroScroll, useHeroScroll } from "@/components/sections/HeroScroll";
import { business, whatsappWith } from "@/data/site";
import { GrandBackdrop } from "./GrandBackdrop";
import s from "./HeroShowroom.module.css";

/**
 * 00 · Showroom ring — PA Printers' real work on a 3D ring.
 *   Drag or swipe to spin it (with momentum), tap any piece to open it,
 *   and ask about that exact piece on WhatsApp.
 *   01 All work · 02 Cards & stationery · 03 Diaries & gifts — one per scroll;
 *   each scroll turns the ring to that group and lights it up.
 */

type Group = "print" | "gift";
type Piece = { src: string; title: string; tag: string; group: Group };

const pieces: Piece[] = [
  { src: "/images/work-cards.jpg", title: "Visiting cards", tag: "Matte & spot colour", group: "print" },
  { src: "/images/work-radiant-card.jpg", title: "Radiant Dental Clinic", tag: "Visiting card design", group: "print" },
  { src: "/images/work-gaming-cards.jpg", title: "QR visiting cards", tag: "Rounded corners, boxed", group: "print" },
  { src: "/images/work-stationery.jpg", title: "Letterheads & envelopes", tag: "Business stationery", group: "print" },
  { src: "/images/work-brochures.jpg", title: "Brochures & flyers", tag: "Folded, full colour", group: "print" },
  { src: "/images/work-offset.jpg", title: "Offset printing", tag: "Long runs, true colour", group: "print" },
  { src: "/images/work-card-box.jpg", title: "Skandha Trading", tag: "Cards packed & delivered", group: "print" },
  { src: "/images/work-diaries.jpg", title: "Custom diaries", tag: "Undated 2027–2029", group: "gift" },
  { src: "/images/book-diaries.jpg", title: "Name diary gift set", tag: "Diary, pen & keychain", group: "gift" },
  { src: "/images/work-gifts.jpg", title: "Corporate gifts", tag: "Boxes & carry bags", group: "gift" },
  { src: "/images/work-union-bank.jpg", title: "Union Bank gift jars", tag: "Labels & box sleeve", group: "gift" },
  { src: "/images/work-dhanalakshmi-calendar.jpg", title: "Sri Dhanalakshmi Jewellery", tag: "2027 daily calendar", group: "gift" },
  { src: "/images/work-viji-gift.jpg", title: "Viji Consultant", tag: "Sapling gift boxes", group: "gift" },
];

const N = pieces.length;
const STEP = 360 / N;

const steps = [
  {
    no: "01",
    label: "All work",
    short: "All work",
    kicker: "Est. 2025 · Your ideas, perfectly printed",
    title: ["Spin through", "our print shop."],
    lead: "Drag the ring to look around. Tap any piece to see it up close.",
    group: null as Group | null,
  },
  {
    no: "02",
    label: "Cards & stationery",
    short: "Cards",
    kicker: "Visiting cards · Letterheads · Brochures",
    title: ["Paper that", "speaks for you."],
    lead: "Cards, letterheads, bill books and brochures, printed sharp in Erode.",
    group: "print" as Group,
  },
  {
    no: "03",
    label: "Diaries & gifts",
    short: "Gifts",
    kicker: "Diaries · Gift boxes · Calendars",
    title: ["Gifts they keep", "all year."],
    lead: "Branded diaries, gift sets and calendars with your name on them.",
    group: "gift" as Group,
  },
];

/** angle that brings the middle of a group to the front */
const groupAngle = (g: Group) => {
  const idx = pieces.map((p, i) => (p.group === g ? i : -1)).filter((i) => i >= 0);
  return -Math.floor((idx[0] + idx[idx.length - 1]) / 2) * STEP;
};

/** nearest equivalent of `to` to `from`, so the ring takes the short way round */
const nearest = (from: number, to: number) => to + Math.round((from - to) / 360) * 360;

function Showroom({ id }: { id: string }) {
  const { active, stage, goToStage } = useHeroScroll();
  const current = active ? stage : 0;
  const group = steps[current].group;

  const ring = useRef<HTMLDivElement>(null);
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const rot = useRef(0);
  const vel = useRef(0);
  const target = useRef<number | null>(null);
  const drag = useRef<{ x: number; last: number; t: number; moved: number } | null>(null);
  const idle = useRef(true);
  const [open, setOpen] = useState<number | null>(null);
  const [front, setFront] = useState(0);

  // one animation loop: momentum, tweening to a target, gentle drift
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let lastFront = -1;
    let last = performance.now();
    const tick = (now: number) => {
      // frame-rate independent: k = how many 60fps frames passed
      const k = Math.min(4, Math.max(0.25, (now - last) / 16.7));
      last = now;
      if (!drag.current) {
        if (target.current !== null) {
          const d = target.current - rot.current;
          rot.current += reduce ? d : d * (1 - Math.pow(1 - 0.1, k));
          if (Math.abs(d) < 0.05) {
            rot.current = target.current;
            target.current = null;
          }
        } else if (Math.abs(vel.current) > 0.01) {
          rot.current += vel.current * k;
          vel.current *= Math.pow(0.95, k);
        } else if (idle.current && !reduce) {
          rot.current -= 0.05 * k;
        }
      }
      const el = ring.current;
      if (el) el.style.setProperty("--rot", `${rot.current.toFixed(3)}deg`);
      // how directly each piece faces the viewer (1 = straight on)
      let best = 0;
      let bestFace = -2;
      tiles.current.forEach((t, i) => {
        if (!t) return;
        const face = Math.cos(((i * STEP + rot.current) * Math.PI) / 180);
        t.style.setProperty("--face", face.toFixed(3));
        if (face > bestFace) {
          bestFace = face;
          best = i;
        }
      });
      if (best !== lastFront) {
        lastFront = best;
        setFront(best);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // each scroll turns the ring to its group
  useEffect(() => {
    setOpen(null);
    if (group) {
      idle.current = false;
      vel.current = 0;
      target.current = nearest(rot.current, groupAngle(group));
    } else {
      idle.current = true;
    }
  }, [group]);

  const spinTo = useCallback((i: number) => {
    idle.current = false;
    vel.current = 0;
    target.current = nearest(rot.current, -i * STEP);
  }, []);

  const onDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    drag.current = { x: e.clientX, last: e.clientX, t: performance.now(), moved: 0 };
    vel.current = 0;
    target.current = null;
    idle.current = false;
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.last;
    const w = (e.currentTarget as HTMLElement).clientWidth || 1000;
    const deg = (dx / w) * 220;
    rot.current += deg;
    const now = performance.now();
    vel.current = deg / Math.max(1, (now - d.t) / 16.7);
    d.moved += Math.abs(dx);
    d.last = e.clientX;
    d.t = now;
    if (d.moved > 6) (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    if (d && performance.now() - d.t > 80) vel.current = 0;
  };
  const onTileClick = (i: number) => (e: React.MouseEvent) => {
    // a drag that ends on a tile is not a tap
    if (Math.abs(vel.current) > 0.4) {
      e.preventDefault();
      return;
    }
    spinTo(i);
    setOpen(i);
  };

  // keyboard: arrows turn the ring, Escape closes the piece
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const piece = open === null ? null : pieces[open];
  const ask = whatsappWith(
    piece
      ? `Hello ${business.name}, I saw "${piece.title}" (${piece.tag}) on your website. I would like something similar.`
      : `Hello ${business.name}, I would like a quote for printing.`,
  );

  return (
    <section className={s.hero} id={id} aria-labelledby={`${id}-title`} data-step={current} data-header-dark>
      <GrandBackdrop />

      <div className={`container ${s.top}`}>
        <h1 id={`${id}-title`} className="sr-only">
          {business.name} — offset &amp; digital printing, diaries and gifts in Erode
        </h1>
        <div className={s.slides}>
          {steps.map((st, i) => (
            <div key={st.no} className={s.slide} data-on={i === current} aria-hidden={i !== current}>
              <p className={s.kicker}>{st.kicker}</p>
              <p className={s.title}>
                {st.title.map((line, j) => (
                  <span key={line} className={s.lineWrap} style={{ "--j": j } as React.CSSProperties}>
                    <span className={j === 1 ? s.accent : undefined}>{line}</span>
                  </span>
                ))}
              </p>
              <p className={s.lead}>{st.lead}</p>
            </div>
          ))}
        </div>

        <nav className={s.steps} aria-label="Hero steps">
          {steps.map((st, i) => (
            <button
              key={st.no}
              type="button"
              data-state={i === current ? "current" : "other"}
              aria-current={i === current ? "step" : undefined}
              onClick={() => goToStage(i)}
            >
              <b>{st.no}</b>
              <span className={s.long}>{st.label}</span>
              <span className={s.short}>{st.short}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* the ring */}
      <div
        className={s.stage}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onLostPointerCapture={onUp}
        role="group"
        aria-label="Our work — drag to spin, tap a piece to open it"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") spinTo((front + 1) % N);
          if (e.key === "ArrowRight") spinTo((front - 1 + N) % N);
        }}
      >
        <div className={s.ring} ref={ring}>
          {pieces.map((p, i) => (
            <button
              key={p.src}
              ref={(el) => {
                tiles.current[i] = el;
              }}
              type="button"
              className={s.tile}
              style={{ "--i": i } as React.CSSProperties}
              data-dim={group !== null && p.group !== group}
              onClick={onTileClick(i)}
              aria-label={`${p.title} — ${p.tag}`}
            >
              <span className={s.front}>
                <Image src={p.src} alt="" fill sizes="240px" className={s.photo} draggable={false} />
                <span className={s.caption}>
                  <b>{p.title}</b>
                  <small>{p.tag}</small>
                </span>
              </span>
              <span className={s.back} aria-hidden="true">
                <span>PA</span>
              </span>
            </button>
          ))}
        </div>
        <span className={s.floor} aria-hidden="true" />
        <p className={s.hint} aria-hidden="true">
          <span>←</span> <i className={s.long}>drag</i>
          <i className={s.short}>swipe</i> to spin · tap to open <span>→</span>
        </p>
      </div>

      <div className={s.cta}>
        <a href={ask} className={`btn ${s.wa}`} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon size={18} /> <span className={s.long}>Get a quote on WhatsApp</span>
          <span className={s.short}>WhatsApp quote</span>
        </a>
        <a href="#work" className={`btn ${s.ghost}`}>
          Our Work <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>

      {/* the opened piece */}
      <div className={s.viewer} data-open={piece !== null} onClick={() => setOpen(null)} aria-hidden={piece === null}>
        {piece && (
          <figure
            className={s.sheet}
            role="dialog"
            aria-modal="false"
            aria-label={piece.title}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={s.sheetPhoto}>
              <Image src={piece.src} alt={`${piece.title} — ${piece.tag}, printed by ${business.name}`} fill sizes="(max-width: 860px) 90vw, 560px" />
            </div>
            <figcaption>
              <small>{piece.group === "gift" ? "Diaries & gifts" : "Cards & stationery"}</small>
              <b>{piece.title}</b>
              <span>{piece.tag}</span>
              <a href={ask} className={`btn ${s.wa}`} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> Ask for something like this
              </a>
            </figcaption>
            <button type="button" className={s.close} onClick={() => setOpen(null)} aria-label="Close">
              <X size={20} />
            </button>
          </figure>
        )}
      </div>
    </section>
  );
}

export function HeroShowroom({ id = "top" }: { id?: string }) {
  return (
    <HeroScroll solo>
      <Showroom id={id} />
    </HeroScroll>
  );
}
