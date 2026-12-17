"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappWith } from "@/data/site";
import { HeroScroll, useHeroScroll } from "./HeroScroll";
import s from "./HeroCarousel3D.module.css";

/**
 * 3D turntable. Nine real printed products stand in a ring on a glossy
 * stage. One scroll = the ring turns once (120°) and the next group of three
 * comes to the front: cards → calendars & gifts → packaging.
 */

const ITEMS = [
  { src: "/images/cut/cards.webp", w: 900, h: 461, k: 0.8 },
  { src: "/images/cut/radiant.webp", w: 735, h: 562, k: 1 },
  { src: "/images/cut/gamingcards.webp", w: 671, h: 608, k: 0.85 },
  { src: "/images/cut/diaryset.webp", w: 720, h: 662, k: 0.9 },
  { src: "/images/cut/calendar.webp", w: 541, h: 800, k: 1.12 },
  { src: "/images/cut/giftbox.webp", w: 778, h: 846, k: 0.9 },
  { src: "/images/cut/giftbag.webp", w: 492, h: 670, k: 0.9 },
  { src: "/images/cut/cardbox.webp", w: 777, h: 569, k: 1 },
  { src: "/images/cut/unionbank.webp", w: 800, h: 226, k: 0.85 },
] as const;

const STEP = 360 / ITEMS.length; // 40°

const STAGES = [
  {
    no: "01",
    kind: "Visiting cards",
    line: "Business cards, letterheads and stationery that make the first hello count.",
  },
  {
    no: "02",
    kind: "Calendars & gifts",
    line: "Calendars, diaries and corporate gift sets, printed with your brand.",
  },
  {
    no: "03",
    kind: "Packaging",
    line: "Custom boxes, bags and product packs, printed, cut and folded to fit.",
  },
] as const;

/** ring angle (deg) that puts the middle product of a group at the front */
const angleFor = (stage: number) => -(stage * 3 + 1) * STEP;

/** true on phone-sized screens, where the ring turns by itself */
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

/** on phones, each group stays this long before the ring turns on (ms) */
const AUTO = 3600;

const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function Turntable() {
  const { active, stage, goToStage } = useHeroScroll();
  const phone = usePhone();
  const [auto, setAuto] = useState(0);
  const [autoKey, setAutoKey] = useState(0);
  const current = phone ? auto : active ? stage : 0;

  const stageRef = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);
  const theta = useRef(angleFor(0));
  const anim = useRef<number | null>(null);
  const place = useRef<() => void>(() => {});

  // lay out the ring for the current angle
  useEffect(() => {
    place.current = () => {
      const el = stageRef.current;
      if (!el) return;
      const W = el.clientWidth;
      // the header sits over the top of the hero: lay the ring out in the space below it
      const top0 = parseFloat(getComputedStyle(el).getPropertyValue("--header-h")) || 80;
      const H = el.clientHeight - top0;
      const phone = W <= 760;
      const rx = phone ? W * 0.38 : Math.min(W * 0.4, 660);
      const ry = H * (phone ? 0.06 : 0.09);
      const cy = top0 + H * (phone ? 0.54 : 0.62);
      const front = H * (phone ? 0.34 : 0.46);
      const maxW = W * (phone ? 0.6 : 0.28);

      items.current.forEach((node, i) => {
        if (!node) return;
        const it = ITEMS[i];
        const a = ((theta.current + i * STEP) * Math.PI) / 180;
        const depth = (Math.cos(a) + 1) / 2; // 1 = front, 0 = back
        const near = Math.pow(depth, 3.2);
        const scale = 0.34 + 0.66 * near;
        let h = front * it.k * scale;
        let w = h * (it.w / it.h);
        if (w > maxW * scale) {
          w = maxW * scale;
          h = w / (it.w / it.h);
        }
        const x = W / 2 + Math.sin(a) * rx - w / 2;
        const y = cy + Math.cos(a) * ry - h;
        node.style.width = `${w}px`;
        node.style.height = `${h}px`;
        node.style.transform = `translate3d(${x}px, ${y}px, 0) perspective(1000px) rotateY(${-Math.sin(a) * 28}deg)`;
        node.style.zIndex = String(Math.round(depth * 100));
        node.style.filter = `brightness(${0.42 + 0.58 * near}) saturate(${0.7 + 0.3 * near})${depth < 0.35 ? " blur(1.2px)" : ""}`;
        node.style.opacity = String(0.55 + 0.45 * Math.min(1, depth * 1.6));
      });
    };
    place.current();
    const ro = new ResizeObserver(() => place.current());
    if (stageRef.current) ro.observe(stageRef.current);
    return () => ro.disconnect();
  }, []);

  // phones: the ring turns by itself while the hero is on screen
  useEffect(() => {
    if (!phone) return;
    const el = stageRef.current;
    let seen = true;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.3 });
    if (el) io.observe(el);
    const id = window.setInterval(() => {
      if (seen && !document.hidden) setAuto((a) => (a + 1) % STAGES.length);
    }, AUTO);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, [phone, autoKey]);

  // one smooth turn per stage change, always the short way round
  useEffect(() => {
    const from = theta.current;
    const delta = ((((angleFor(current) - from) % 360) + 540) % 360) - 180;
    const target = from + delta;
    if (Math.abs(target - from) < 0.01) return;
    if (anim.current) cancelAnimationFrame(anim.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      theta.current = target;
      place.current();
      return;
    }
    const t0 = performance.now();
    const dur = 1150;
    const tick = (now: number) => {
      const u = Math.min(1, (now - t0) / dur);
      theta.current = from + (target - from) * inOut(u);
      place.current();
      anim.current = u < 1 ? requestAnimationFrame(tick) : null;
    };
    anim.current = requestAnimationFrame(tick);
    return () => {
      if (anim.current) cancelAnimationFrame(anim.current);
    };
  }, [current]);

  const st = STAGES[current];
  const quote = whatsappWith(
    ["Hello PA Printers, I'd like a quote.", `Item: ${st.kind}`, "Quantity: ", "Size / paper: "].join("\n"),
  );

  return (
    <section
      className={s.hero}
      id="top"
      aria-labelledby="top-title"
      data-stage={current}
      data-header-dark=""
      data-header-clear=""
    >
      <div className={s.bg} aria-hidden="true">
        <span className={s.rays} />
        <span className={s.halo} />
        <span className={s.dots} />
        <span className={s.stars} />
        <span className={s.horizon} />
        <span className={s.vignette} />
      </div>

      <header className={s.head}>
        <p className={s.eyebrow}>Est. 2025 · Offset &amp; digital printing · Erode</p>
        <h1 id="top-title" className={s.title}>
          Everything your brand prints, <em>in one place.</em>
        </h1>
      </header>

      <div className={s.stage} ref={stageRef} aria-hidden="true">
        <span className={s.floor} />
        {ITEMS.map((it, i) => (
          <div
            key={it.src}
            className={s.item}
            ref={(n) => {
              items.current[i] = n;
            }}
          >
            <Image src={it.src} alt="" fill sizes="(max-width: 700px) 60vw, 30vw" priority={i < 3} />
          </div>
        ))}
      </div>

      <footer className={s.foot}>
        <div className={s.caption} aria-live="polite">
          {STAGES.map((g, i) => (
            <div key={g.no} className={s.capSlide} data-on={i === current} aria-hidden={i !== current}>
              <p className={s.capNo}>
                {g.no} <span>/ 03</span>
              </p>
              <p className={s.capKind}>{g.kind}</p>
              <p className={s.capLine}>{g.line}</p>
            </div>
          ))}
        </div>

        <nav className={s.rail} aria-label="Hero steps">
          {STAGES.map((g, i) => (
            <button
              key={g.no}
              type="button"
              data-on={i === current}
              aria-current={i === current ? "step" : undefined}
              onClick={() => {
                if (phone) {
                  setAuto(i);
                  setAutoKey((k) => k + 1);
                } else goToStage(i);
              }}
            >
              <b>{g.no}</b>
              <span>{g.kind}</span>
            </button>
          ))}
        </nav>

        <div className={s.actions}>
          <a href={quote} className={`btn btn-primary ${s.cta}`} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} /> Get a quote
          </a>
          <a href="#work" className={`btn ${s.ghost}`}>
            See our work <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </section>
  );
}

export function HeroCarousel3D() {
  return (
    <HeroScroll solo under free>
      <Turntable />
    </HeroScroll>
  );
}
