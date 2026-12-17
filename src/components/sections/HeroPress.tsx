"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappWith } from "@/data/site";
import { HeroScroll, useHeroScroll } from "./HeroScroll";
import s from "./HeroPress.module.css";

/**
 * Fresh off the press. A real production printer stands on a royal-blue
 * stage. One scroll = one print run: the next job slides out of the
 * printer's output tray and lands in front of it, while the last one moves
 * on. Three runs: visiting cards → calendars → packaging.
 */

const PRINTER = { src: "/images/press/printer.webp", w: 1600, h: 861 };
/** where prints leave the machine, as a share of the printer image */
const SLOT = { x: 0.085, y: 0.3 };

const JOBS = [
  {
    no: "01",
    kind: "Visiting cards",
    line: "Business cards and stationery that make the first hello count.",
    img: { src: "/images/cut/radiant.webp", w: 735, h: 562 },
    size: 0.36,
  },
  {
    no: "02",
    kind: "Calendars & gifts",
    line: "Calendars, diaries and corporate gift sets, printed with your brand.",
    img: { src: "/images/cut/calendar.webp", w: 541, h: 800 },
    size: 0.5,
  },
  {
    no: "03",
    kind: "Packaging",
    line: "Custom boxes, bags and product packs, printed, cut and folded to fit.",
    img: { src: "/images/cut/cardbox.webp", w: 777, h: 569 },
    size: 0.38,
  },
] as const;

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

/** on phones, each print stays this long before the next run (ms) */
const AUTO = 3800;
const RUN = 1300;

const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function Press() {
  const { active, stage, goToStage } = useHeroScroll();
  const phone = usePhone();
  const [auto, setAuto] = useState(0);
  const [autoKey, setAutoKey] = useState(0);
  const [run, setRun] = useState(0);
  const current = phone ? auto : active ? stage : 0;

  const stageRef = useRef<HTMLDivElement>(null);
  const printerRef = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);
  const t = useRef(0);
  const anim = useRef<number | null>(null);
  const place = useRef<() => void>(() => {});

  useEffect(() => {
    place.current = () => {
      const el = stageRef.current;
      const pr = printerRef.current;
      if (!el || !pr) return;
      const W = el.clientWidth;
      const top0 = parseFloat(getComputedStyle(el).getPropertyValue("--header-h")) || 80;
      const H = el.clientHeight - top0;
      const narrow = W <= 760;

      // the printer box, relative to the stage
      const box = pr.getBoundingClientRect();
      const st = el.getBoundingClientRect();
      const px = box.left - st.left;
      const py = box.top - st.top;
      const slot = { x: px + SLOT.x * box.width, y: py + SLOT.y * box.height };
      // where a finished print rests: on the floor, in front of the printer's left side
      const rest = narrow
        ? { x: W * 0.5, y: top0 + H * 0.74 }
        : { x: px + box.width * 0.02, y: py + box.height * 1.02 };
      const ctrl = { x: slot.x - (narrow ? W * 0.08 : W * 0.12), y: slot.y + (narrow ? H * 0.02 : 0) };

      items.current.forEach((node, i) => {
        if (!node) return;
        const job = JOBS[i];
        const base = (narrow ? H * 0.62 : H) * job.size;
        let h = base;
        let w = h * (job.img.w / job.img.h);
        const maxW = narrow ? W * 0.62 : W * 0.3;
        if (w > maxW) {
          w = maxW;
          h = w / (job.img.w / job.img.h);
        }
        node.style.width = `${w}px`;
        node.style.height = `${h}px`;
        node.style.left = `${-w / 2}px`;
        node.style.top = `${-h}px`; // anchored at the bottom centre

        // > 0 still to print, 0 resting, < 0 moved on (wrapped, so the runs can loop)
        const n = JOBS.length;
        const u = ((((i - t.current) % n) + n + n / 2) % n) - n / 2;
        let x = rest.x;
        let y = rest.y;
        let k = 1;
        let rot = 0;
        let o = 1;
        let behind = false;
        if (u >= 1 || u <= -1) {
          o = 0;
        } else if (u > 0) {
          // coming out of the slot: along the tray, then down onto the floor
          const e = 1 - u;
          const a = (1 - e) * (1 - e);
          const b = 2 * (1 - e) * e;
          const c = e * e;
          x = a * slot.x + b * ctrl.x + c * rest.x;
          y = a * (slot.y + h * 0.12) + b * (ctrl.y + h * 0.12) + c * rest.y;
          k = 0.18 + 0.82 * e;
          rot = -14 * (1 - e);
          o = clamp01(e * 6);
          behind = e < 0.22;
        } else {
          // moving on: handed forward, towards you, and fades
          const e = -u;
          x = rest.x - e * (narrow ? W * 0.12 : W * 0.1);
          y = rest.y + e * H * 0.26;
          k = 1 + 0.3 * e;
          rot = -5 * e;
          o = clamp01(1 - e * 1.6);
        }
        node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${k.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`;
        node.style.opacity = o.toFixed(3);
        node.style.zIndex = behind ? "1" : String(10 + Math.round((1 - Math.abs(u)) * 10));
        node.style.visibility = o < 0.01 ? "hidden" : "visible";
      });
    };
    place.current();
    const ro = new ResizeObserver(() => place.current());
    if (stageRef.current) ro.observe(stageRef.current);
    return () => ro.disconnect();
  }, []);

  // phones: a new print run on its own while the hero is on screen
  useEffect(() => {
    if (!phone) return;
    const el = stageRef.current;
    let seen = true;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.3 });
    if (el) io.observe(el);
    const id = window.setInterval(() => {
      if (seen && !document.hidden) setAuto((a) => (a + 1) % JOBS.length);
    }, AUTO);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, [phone, autoKey]);

  // one print run per stage change
  useEffect(() => {
    const start = t.current;
    const n = JOBS.length;
    const here = Math.round(start);
    // phones always print forwards, looping round; laptops step to the stage
    const target = phone ? here + ((((current - here) % n) + n) % n) : current;
    if (Math.abs(target - start) < 0.001) return;
    if (anim.current) cancelAnimationFrame(anim.current);
    setRun((r) => r + 1);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      t.current = target;
      place.current();
      return;
    }
    const t0 = performance.now();
    const dur = Math.abs(target - start) > 1.01 ? RUN * 1.3 : RUN;
    const tick = (now: number) => {
      const u = Math.min(1, (now - t0) / dur);
      t.current = start + (target - start) * inOut(u);
      place.current();
      anim.current = u < 1 ? requestAnimationFrame(tick) : null;
    };
    anim.current = requestAnimationFrame(tick);
    return () => {
      if (anim.current) cancelAnimationFrame(anim.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  const job = JOBS[current];
  const quote = whatsappWith(
    ["Hello PA Printers, I'd like a quote.", `Item: ${job.kind}`, "Quantity: ", "Size / paper: "].join("\n"),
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
        <span className={s.dots} />
        <span className={s.stars} />
        <span className={s.floor} />
        <span className={s.vignette} />
      </div>

      <div className={s.copy}>
        <p className={s.eyebrow}>Est. 2025 · Offset &amp; digital printing · Erode</p>
        <h1 id="top-title" className={s.title}>
          Fresh off <em>our press.</em>
        </h1>
        <div className={s.caption} aria-live="polite">
          {JOBS.map((g, i) => (
            <div key={g.no} className={s.capSlide} data-on={i === current} aria-hidden={i !== current}>
              <p className={s.capNo}>
                Print run {g.no} <span>/ 03</span>
              </p>
              <p className={s.capKind}>{g.kind}</p>
              <p className={s.capLine}>{g.line}</p>
            </div>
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
      </div>

      <div className={s.stage} ref={stageRef} aria-hidden="true">
        <div className={s.printer} ref={printerRef} style={{ "--r": PRINTER.w / PRINTER.h } as React.CSSProperties}>
          <span className={s.shadow} />
          <Image src={PRINTER.src} alt="" fill sizes="(max-width: 760px) 110vw, 64vw" priority />
          {/* the touchscreen lights up and the output slot glows on every run */}
          <span key={`g${run}`} className={s.screenGlow} data-run={run > 0} />
          <span key={`s${run}`} className={s.slotGlow} data-run={run > 0} />
          <span className={s.status}>
            <i />
            <b>Printing</b> {job.no}/03 · {job.kind}
            <span key={`p${run}`} className={s.progress} data-run={run > 0} />
          </span>
        </div>
        {JOBS.map((g, i) => (
          <div
            key={g.no}
            className={s.item}
            ref={(n) => {
              items.current[i] = n;
            }}
          >
            <Image src={g.img.src} alt="" fill sizes="(max-width: 760px) 60vw, 30vw" priority={i === 0} />
          </div>
        ))}
      </div>

      <nav className={s.rail} aria-label="Hero steps">
        {JOBS.map((g, i) => (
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
    </section>
  );
}

export function HeroPress() {
  return (
    <HeroScroll solo under free>
      <Press />
    </HeroScroll>
  );
}
