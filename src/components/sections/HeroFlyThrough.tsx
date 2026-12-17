"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappWith } from "@/data/site";
import { HeroScroll, useHeroScroll } from "./HeroScroll";
import s from "./HeroFlyThrough.module.css";

/**
 * Royal gallery fly-through. Real printed products float in 3D space, one
 * group behind the other, each framed by a golden ring. One scroll = the
 * camera glides forward once, through the ring, to the next group:
 * cards → calendars & gifts → packaging.
 */

/** distance between groups, in scene units */
const D = 1500;
/** camera focal length, in scene units */
const P = 1100;

type Item = { src: string; w: number; h: number; x: number; y: number; z: number; size: number; tilt: number };

// x as a share of the width, y and size as a share of the height, z in scene units
const ITEMS: Item[] = [
  { src: "/images/cut/radiant.webp", w: 735, h: 562, x: 0, y: 0.02, z: 0, size: 0.42, tilt: -3 },
  { src: "/images/cut/cards.webp", w: 900, h: 461, x: -0.3, y: 0.13, z: -320, size: 0.3, tilt: 4 },
  { src: "/images/cut/gamingcards.webp", w: 671, h: 608, x: 0.3, y: -0.06, z: -420, size: 0.34, tilt: -5 },

  { src: "/images/cut/calendar.webp", w: 541, h: 800, x: 0, y: 0.01, z: -D, size: 0.5, tilt: 2 },
  { src: "/images/cut/diaryset.webp", w: 720, h: 662, x: -0.29, y: 0.09, z: -D - 320, size: 0.36, tilt: -4 },
  { src: "/images/cut/giftbox.webp", w: 778, h: 846, x: 0.29, y: -0.04, z: -D - 400, size: 0.38, tilt: 4 },

  { src: "/images/cut/cardbox.webp", w: 777, h: 569, x: 0, y: 0.02, z: -2 * D, size: 0.42, tilt: -2 },
  { src: "/images/cut/giftbag.webp", w: 492, h: 670, x: -0.29, y: 0.06, z: -2 * D - 320, size: 0.4, tilt: 3 },
  { src: "/images/cut/unionbank.webp", w: 800, h: 226, x: 0.3, y: -0.02, z: -2 * D - 420, size: 0.15, tilt: -3 },
];

/** a golden ring frames each group, just behind it */
const RINGS = [0, 1, 2].map((g) => -g * D - 560);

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

/** true on phone-sized screens, where the camera moves by itself */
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

/** on phones, each group stays this long before the camera moves on (ms) */
const AUTO = 3800;

const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function Gallery() {
  const { active, stage, goToStage } = useHeroScroll();
  const phone = usePhone();
  const [auto, setAuto] = useState(0);
  const [autoKey, setAutoKey] = useState(0);
  const current = phone ? auto : active ? stage : 0;

  const stageRef = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);
  const rings = useRef<(HTMLSpanElement | null)[]>([]);
  const cam = useRef(0);
  const anim = useRef<number | null>(null);
  const place = useRef<() => void>(() => {});

  // project the scene for the current camera position
  useEffect(() => {
    place.current = () => {
      const el = stageRef.current;
      if (!el) return;
      const W = el.clientWidth;
      const top0 = parseFloat(getComputedStyle(el).getPropertyValue("--header-h")) || 80;
      const H = el.clientHeight - top0;
      const narrow = W <= 760;
      const cx = W / 2;
      const cy = top0 + H * (narrow ? 0.4 : 0.5);
      const unitH = narrow ? H * 0.6 : H * 1.08;
      const spread = narrow ? W * 1.15 : W;

      const vis = (d: number) => {
        // fades out as it flies past the camera, and into the haze far away
        const near = clamp01((620 - d) / 420);
        const far = clamp01((d + 2300) / 800);
        return near * far;
      };

      // sizes are set at the scale they rest at (k = 1) and only moved and scaled per frame,
      // so every frame is a cheap compositor update
      const sized = el.dataset.sized === `${W}x${H}`;
      el.dataset.sized = `${W}x${H}`;

      items.current.forEach((node, i) => {
        if (!node) return;
        const it = ITEMS[i];
        let h = unitH * it.size;
        let w = h * (it.w / it.h);
        const maxW = narrow ? W * 0.62 : W * 0.3;
        if (w > maxW) {
          w = maxW;
          h = w / (it.w / it.h);
        }
        if (!sized) {
          node.style.width = `${w}px`;
          node.style.height = `${h}px`;
          node.style.left = `${-w / 2}px`;
          node.style.top = `${-h / 2}px`;
        }
        const d = it.z + cam.current;
        const k = P / (P - Math.min(d, P - 60));
        const x = cx + it.x * spread * k;
        const y = cy + it.y * unitH * k;
        // fade out as it flies past the camera; dim into the haze far away
        const haze = clamp01(1 + d / 1900);
        const o = vis(d) * (0.35 + 0.65 * haze);
        node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${k.toFixed(4)}) rotate(${it.tilt}deg)`;
        node.style.opacity = o.toFixed(3);
        node.style.zIndex = String(Math.round(3000 + d));
        node.style.visibility = o < 0.01 ? "hidden" : "visible";
      });

      rings.current.forEach((node, g) => {
        if (!node) return;
        const size = narrow ? Math.min(W * 1.36, unitH * 1.9) : unitH * 0.88;
        if (!sized) {
          node.style.width = `${size}px`;
          node.style.height = `${size}px`;
          node.style.left = `${-size / 2}px`;
          node.style.top = `${-size / 2}px`;
        }
        const d = RINGS[g] + cam.current;
        const k = P / (P - Math.min(d, P - 60));
        node.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) scale(${k.toFixed(4)})`;
        const o = vis(d) * clamp01((d + 2000) / 900);
        node.style.opacity = o.toFixed(3);
        node.style.zIndex = String(Math.round(3000 + d));
        node.style.visibility = o < 0.01 ? "hidden" : "visible";
      });
    };
    place.current();
    const ro = new ResizeObserver(() => place.current());
    if (stageRef.current) ro.observe(stageRef.current);
    return () => ro.disconnect();
  }, []);

  // phones: the camera moves on by itself while the hero is on screen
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

  // one smooth glide per stage change
  useEffect(() => {
    const from = cam.current;
    const target = current * D;
    if (Math.abs(target - from) < 0.5) return;
    if (anim.current) cancelAnimationFrame(anim.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cam.current = target;
      place.current();
      return;
    }
    const t0 = performance.now();
    // going back to the start from the last group is a longer trip
    const dur = Math.abs(target - from) > D ? 1500 : 1200;
    const tick = (now: number) => {
      const u = Math.min(1, (now - t0) / dur);
      cam.current = from + (target - from) * inOut(u);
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
        <span className={s.dots} />
        <span className={s.stars} />
        <span className={s.vignette} />
      </div>

      <header className={s.head}>
        <p className={s.eyebrow}>Est. 2025 · Offset &amp; digital printing · Erode</p>
        <h1 id="top-title" className={s.title}>
          Step into our <em>print gallery.</em>
        </h1>
      </header>

      <div className={s.stage} ref={stageRef} aria-hidden="true">
        {RINGS.map((z, g) => (
          <span
            key={z}
            className={s.ring}
            ref={(n) => {
              rings.current[g] = n;
            }}
          />
        ))}
        {ITEMS.map((it, i) => (
          <div
            key={it.src}
            className={s.item}
            ref={(n) => {
              items.current[i] = n;
            }}
          >
            <Image src={it.src} alt="" fill sizes="(max-width: 760px) 60vw, 30vw" priority={i < 3} />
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

export function HeroFlyThrough() {
  return (
    <HeroScroll solo under free>
      <Gallery />
    </HeroScroll>
  );
}
