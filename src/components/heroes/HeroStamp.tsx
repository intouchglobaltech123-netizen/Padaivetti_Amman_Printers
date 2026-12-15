"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { HeroScroll, useHeroScroll } from "@/components/sections/HeroScroll";
import { business, whatsappWith } from "@/data/site";
import { GrandBackdrop } from "./GrandBackdrop";
import s from "./HeroStamp.module.css";

/**
 * 00 · Stamp & letterpress — a sheet of cotton paper the visitor can stamp.
 *   01 Stamp: tap the paper to stamp the PA Printers seal; pick the ink
 *   02 Press: a letterpress platen comes down and debosses the headline
 *   03 Foil:  the pressed letters fill with gold foil and the sheet is signed
 *             with a gold seal, ready to order on WhatsApp
 * One step per scroll.
 */

const INKS = [
  { id: "red", label: "Red", color: "#c8102e" },
  { id: "navy", label: "Navy", color: "#0d2a66" },
  { id: "teal", label: "Teal", color: "#13849f" },
  { id: "foil", label: "Gold foil", color: "#c9a24a" },
] as const;
type Ink = (typeof INKS)[number]["id"];

type Mark = { id: number; x: number; y: number; rot: number; ink: Ink; size: number };

const steps = [
  {
    no: "01",
    label: "Stamp",
    kicker: "Est. 2025 · Erode",
    title: ["Leave your", "mark."],
    lead: "Tap the paper to stamp our seal. Pick an ink and stamp again.",
  },
  {
    no: "02",
    label: "Press",
    kicker: "Offset · Digital · Letterpress finish",
    title: ["Pressed", "with care."],
    lead: "Even pressure, crisp letters, true colour — on every single sheet.",
  },
  {
    no: "03",
    label: "Foil",
    kicker: "Your ideas, perfectly printed",
    title: ["Finished in", "gold foil."],
    lead: "Visiting cards, diaries, invitations — send us your idea on WhatsApp.",
  },
];

const MAX_MARKS = 14;

/** the PA Printers seal; ink is a colour or gold foil */
function Seal({ ink, uid }: { ink: Ink; uid: string }) {
  const color = INKS.find((i) => i.id === ink)?.color ?? "#c8102e";
  const paint = ink === "foil" ? `url(#${uid}-foil)` : color;
  return (
    <svg viewBox="0 0 200 200" className={s.seal} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-foil`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7a5414" />
          <stop offset="0.35" stopColor="#c99a34" />
          <stop offset="0.5" stopColor="#f1d27e" />
          <stop offset="0.65" stopColor="#b8892c" />
          <stop offset="1" stopColor="#7d5816" />
        </linearGradient>
        {/* rubber-stamp texture: wobbly edges and specks where the ink missed */}
        <filter id={`${uid}-ink`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed={uid.length} result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="3.5" result="wobbly" />
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="7" result="speck" />
          <feColorMatrix in="speck" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 1.55" result="holes" />
          <feComposite in="wobbly" in2="holes" operator="in" />
        </filter>
        <path id={`${uid}-arc`} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
      </defs>
      <g filter={`url(#${uid}-ink)`}>
        <circle cx="100" cy="100" r="93" fill="none" stroke={paint} strokeWidth="6" />
        <circle cx="100" cy="100" r="64" fill="none" stroke={paint} strokeWidth="2.5" />
        <text fill={paint} fontSize="15.5" fontWeight="700" letterSpacing="2.6" style={{ fontFamily: "var(--font-sans, sans-serif)" }}>
          <textPath href={`#${uid}-arc`} startOffset="0">
            PADAIVETTI AMMAN PRINTERS ★ ERODE ★
          </textPath>
        </text>
        <text x="100" y="112" textAnchor="middle" fill={paint} fontSize="50" fontWeight="700" style={{ fontFamily: "var(--font-serif, serif)" }}>
          PA
        </text>
        <text x="100" y="136" textAnchor="middle" fill={paint} fontSize="11" fontWeight="700" letterSpacing="3">
          EST. 2025
        </text>
        <path d="M58 100h10M132 100h10" stroke={paint} strokeWidth="2.5" />
      </g>
    </svg>
  );
}

function Desk({ id }: { id: string }) {
  const { active, stage, goToStage } = useHeroScroll();
  const current = active ? stage : 0;
  const uid = useId().replace(/[:«»]/g, "");

  const [ink, setInk] = useState<Ink>("red");
  const [marks, setMarks] = useState<Mark[]>([]);
  const [tool, setTool] = useState<{ x: number; y: number; on: boolean }>({ x: 70, y: 30, on: false });
  const [press, setPress] = useState(false);
  const paper = useRef<HTMLDivElement>(null);
  const seq = useRef(0);
  const touched = useRef(false);

  const stamp = useCallback(
    (x: number, y: number, withInk: Ink) => {
      seq.current += 1;
      const mark: Mark = {
        id: seq.current,
        x,
        y,
        rot: Math.round(Math.random() * 50 - 25),
        ink: withInk,
        size: 0.9 + Math.random() * 0.2,
      };
      setPress(true);
      window.setTimeout(() => setPress(false), 170);
      // the mark lands as the stamp hits the paper
      window.setTimeout(() => setMarks((m) => [...m.slice(-(MAX_MARKS - 1)), mark]), 110);
    },
    [],
  );

  const pos = (e: React.PointerEvent) => {
    const r = paper.current!.getBoundingClientRect();
    return {
      x: Math.max(6, Math.min(94, ((e.clientX - r.left) / r.width) * 100)),
      y: Math.max(5, Math.min(95, ((e.clientY - r.top) / r.height) * 100)),
    };
  };

  const onDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    touched.current = true;
    const p = pos(e);
    setTool({ ...p, on: true });
    stamp(p.x, p.y, ink);
  };

  // a little demo: if nobody has stamped yet, stamp once by itself
  useEffect(() => {
    if (current !== 0) return;
    const t1 = window.setTimeout(() => {
      if (touched.current) return;
      setTool({ x: 70, y: 27, on: true });
    }, 1200);
    const t2 = window.setTimeout(() => {
      if (touched.current) return;
      stamp(70, 27, "red");
    }, 1900);
    const t3 = window.setTimeout(() => {
      if (!touched.current) setTool((t) => ({ ...t, on: false }));
    }, 2700);
    return () => [t1, t2, t3].forEach(window.clearTimeout);
  }, [current, stamp]);

  const quote = whatsappWith(`Hello ${business.name}, I would like a printing quote.`);

  return (
    <section className={s.hero} id={id} aria-labelledby={`${id}-title`} data-step={current} data-header-dark>
      <GrandBackdrop />

      <div className={`container ${s.inner}`}>
        <div className={s.copy}>
          <h1 id={`${id}-title`} className="sr-only">
            {business.name} — offset, digital and letterpress-finish printing in Erode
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

          <div className={s.panel}>
            <div className={s.inks} role="radiogroup" aria-label="Stamp ink">
              <span className={s.inkLabel}>Ink</span>
              {INKS.map((i) => (
                <button
                  key={i.id}
                  type="button"
                  role="radio"
                  aria-checked={ink === i.id}
                  className={s.ink}
                  data-ink={i.id}
                  style={{ "--c": i.color } as React.CSSProperties}
                  onClick={() => setInk(i.id)}
                >
                  <i />
                  <span className={s.inkName}>{i.label}</span>
                  <span className={s.inkShort}>{i.id === "foil" ? "Gold" : i.label}</span>
                </button>
              ))}
              <button type="button" className={s.clear} onClick={() => setMarks([])} disabled={marks.length === 0}>
                Clear
              </button>
            </div>
            <div className={s.actions}>
              <a href={quote} className={`btn ${s.wa}`} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> Get a quote
              </a>
              <a href="#work" className={`btn ${s.ghost}`}>
                Our Work <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav className={s.steps} aria-label="Hero steps">
            {steps.map((st, i) => (
              <button
                key={st.no}
                type="button"
                data-state={i < current ? "done" : i === current ? "current" : "next"}
                aria-current={i === current ? "step" : undefined}
                onClick={() => goToStage(i)}
              >
                <b>{st.no}</b>
                {st.label}
              </button>
            ))}
          </nav>
        </div>

        {/* the sheet */}
        <div className={s.desk}>
          <div className={s.sheetWrap}>
            <span className={s.under} aria-hidden="true" />
            <span className={s.under2} aria-hidden="true" />
            <div
              className={s.paper}
              ref={paper}
              onPointerDown={onDown}
              onPointerMove={(e) => {
                if (e.pointerType === "mouse") setTool({ ...pos(e), on: true });
              }}
              onPointerLeave={() => setTool((t) => ({ ...t, on: false }))}
              role="img"
              aria-label="A sheet of paper you can stamp with the PA Printers seal"
            >
              <div className={s.letterhead} aria-hidden="true">
                <span className={s.logo}>
                  <Image src="/images/pa-logo.png" alt="" fill sizes="60px" />
                </span>
                <span className={s.lhText}>
                  <b>{business.name}</b>
                  <small>Offset &amp; digital printing · Erode</small>
                </span>
              </div>

              <div className={s.press} aria-hidden="true">
                <p className={s.deboss}>
                  Your ideas,
                  <br />
                  perfectly printed.
                </p>
                <p className={`${s.deboss} ${s.foil}`}>
                  Your ideas,
                  <br />
                  perfectly printed.
                </p>
              </div>

              <p className={s.foot} aria-hidden="true">
                {business.legalName} · Est. {business.established}
              </p>

              <div className={s.marks} aria-hidden="true">
                {marks.map((m) => (
                  <span
                    key={m.id}
                    className={s.mark}
                    style={{ left: `${m.x}%`, top: `${m.y}%`, "--rot": `${m.rot}deg`, "--size": m.size } as React.CSSProperties}
                  >
                    <Seal ink={m.ink} uid={`${uid}m${m.id}`} />
                  </span>
                ))}
              </div>

              <span className={s.official} aria-hidden="true">
                <Seal ink="foil" uid={`${uid}official`} />
              </span>

              <span className={s.hint} data-hide={marks.length > 0} aria-hidden="true">
                Tap to stamp
              </span>

              {/* the letterpress platen */}
              <span className={s.platen} aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
            </div>

            {/* the rubber stamp follows the pointer */}
            <span
              className={s.tool}
              data-on={tool.on && current === 0}
              data-press={press}
              style={{ left: `${tool.x}%`, top: `${tool.y}%` } as React.CSSProperties}
              aria-hidden="true"
            >
              <span className={s.knob} />
              <span className={s.neck} />
              <span className={s.block} />
              <span className={s.rubber} style={{ "--c": INKS.find((i) => i.id === ink)?.color } as React.CSSProperties} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HeroStamp({ id = "top" }: { id?: string }) {
  return (
    <HeroScroll solo>
      <Desk id={id} />
    </HeroScroll>
  );
}
