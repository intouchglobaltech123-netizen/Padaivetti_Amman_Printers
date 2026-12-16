"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { photos, workItems } from "@/data/site";
import { useHeroScroll } from "./HeroScroll";
import v from "./HeroVisual.module.css";
import styles from "./HeroPhotoScene.module.css";

/**
 * Hero 3D photo scene — the same pinned 3-stage scroll as the 3D brand kit,
 * but built from realistic photographs floating in 3D space:
 *   1 · Print  — visiting cards up front, stationery and the press behind
 *   2 · Gifts  — undated diaries lead, with the gift box and gift bag
 *   3 · Grow   — every print settles into a flat-lay collage on the table
 * Transforms are interpolated from keyframes on every animation frame.
 */

type Pose = { x: number; y: number; z: number; rx: number; ry: number; rz: number; s: number; o: number };
type World = { rx: number; ry: number; rz: number; s: number };
const P = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1, o = 1): Pose => ({ x, y, z, rx, ry, rz, s, o });

const radiant = workItems.find((w) => w.id === "radiant") ?? workItems[0];

/**
 * The pieces, back to front. Products are real cut-outs in their own shape
 * ("cut"); workshop shots fade softly into the background ("fade").
 */
const PANELS = [
  { key: "press", src: photos.bookPrinting.src, w: 196, h: 262, tag: "", kind: "fade" },
  { key: "gifts", src: "/images/cut/giftbag.webp", w: 200, h: 262, tag: "", kind: "cut" },
  { key: "stationery", src: photos.stationery.src, w: 300, h: 224, tag: "", kind: "fade" },
  { key: "brochure", src: "/images/cut/brochure.webp", w: 320, h: 188, tag: "", kind: "cut" },
  { key: "offset", src: photos.swatches.src, w: 330, h: 184, tag: "", kind: "fade" },
  { key: "giftbox", src: "/images/cut/giftbox.webp", w: 236, h: 257, tag: "", kind: "cut" },
  { key: "diaries", src: "/images/cut/diaries.webp", w: 300, h: 264, tag: "", kind: "cut" },
  { key: "cards", src: "/images/cut/cards.webp", w: 340, h: 174, tag: "", kind: "cut" },
  { key: "radiant", src: "/images/cut/radiant.webp", w: 214, h: 139, tag: "Real client work", kind: "cut" },
] as const;

type Key = (typeof PANELS)[number]["key"] | "seal";
const KEYS: Key[] = [...PANELS.map((p) => p.key), "seal"];

const hide = (x: number, y: number, z = -200) => P(x, y, z, 0, 0, 0, 0.9, 0);

const FRAMES: { t: number; world: World; pose: Record<Key, Pose> }[] = [
  {
    t: -0.3, // intro: prints drift in
    world: { rx: 12, ry: -30, rz: 0, s: 0.9 },
    pose: {
      press: P(-260, -200, -320, 0, 20, -10, 0.9, 0),
      stationery: P(280, -220, -260, 0, -20, 14, 0.9, 0),
      cards: P(-40, 280, 260, 20, -40, -14, 1.2, 0),
      radiant: P(320, 260, 200, 0, -20, 20, 0.9, 0),
      seal: P(-320, 240, 220, 0, 0, -50, 1, 0),
      diaries: hide(0, 380),
      giftbox: hide(340, 0),
      gifts: hide(-340, 40),
      offset: hide(0, -380),
      brochure: hide(340, 220),
    },
  },
  {
    t: 0, // 1 · Print
    world: { rx: 6, ry: -16, rz: 0, s: 1 },
    pose: {
      press: P(-150, -105, -170, 0, 10, -6, 0.92, 1),
      stationery: P(125, -95, -90, 0, -12, 7, 0.94, 1),
      cards: P(-12, 18, 90, 0, -6, -3, 1.16, 1),
      radiant: P(160, 128, 170, 0, -14, 7, 0.9, 1),
      seal: P(-172, 140, 200, 0, 0, -12, 1, 1),
      diaries: hide(0, 360),
      giftbox: hide(320, 0),
      gifts: hide(-320, 40),
      offset: hide(0, -360),
      brochure: hide(320, 200),
    },
  },
  {
    t: 0.22, // print, held — the stack turns a little
    world: { rx: 8, ry: -4, rz: 0, s: 1 },
    pose: {
      press: P(-165, -112, -200, 0, 12, -8, 0.9, 1),
      stationery: P(140, -104, -120, 0, -14, 9, 0.92, 1),
      cards: P(-10, 14, 120, 2, 8, -2, 1.18, 1),
      radiant: P(172, 136, 190, 0, -16, 10, 0.9, 1),
      seal: P(-180, 146, 220, 0, 0, -22, 1, 1),
      diaries: hide(0, 330),
      giftbox: hide(300, 0),
      gifts: hide(-300, 40),
      offset: hide(0, -340),
      brochure: hide(300, 200),
    },
  },
  {
    t: 0.44, // 2 · Gifts
    world: { rx: 8, ry: 14, rz: 0, s: 1 },
    pose: {
      press: P(-320, -220, -360, 0, 10, -6, 0.8, 0),
      stationery: P(280, -230, -320, 0, -20, 10, 0.8, 0),
      cards: P(170, 150, 130, 0, -14, 8, 0.6, 1),
      radiant: P(320, 220, 80, 0, -14, 14, 0.7, 0),
      seal: P(-182, 132, 200, 0, 0, -26, 1, 1),
      diaries: P(-22, 6, 90, 0, -8, -3, 1.16, 1),
      giftbox: P(150, -70, -40, 0, -16, 6, 1, 1),
      gifts: P(-150, -112, -150, 0, 12, -7, 0.92, 1),
      offset: hide(0, -340),
      brochure: hide(300, 200),
    },
  },
  {
    t: 0.58, // gifts, held
    world: { rx: 10, ry: 22, rz: 0, s: 1 },
    pose: {
      press: P(-320, -220, -360, 0, 10, -6, 0.8, 0),
      stationery: P(280, -230, -320, 0, -20, 10, 0.8, 0),
      cards: P(176, 156, 140, 0, -16, 10, 0.6, 1),
      radiant: P(320, 220, 80, 0, -14, 14, 0.7, 0),
      seal: P(-188, 136, 210, 0, 0, -32, 1, 1),
      diaries: P(-20, 2, 110, 2, -12, -4, 1.18, 1),
      giftbox: P(160, -76, -60, 0, -18, 8, 1, 1),
      gifts: P(-160, -118, -170, 0, 14, -8, 0.9, 1),
      offset: hide(0, -320),
      brochure: hide(300, 200),
    },
  },
  {
    t: 0.84, // 3 · Grow — a flat-lay collage on the table
    world: { rx: 50, ry: 0, rz: -24, s: 0.9 },
    pose: {
      press: P(-235, -40, 4, 0, 0, -12, 0.62, 1),
      gifts: P(-215, 175, 6, 0, 0, 9, 0.56, 1),
      stationery: P(150, 205, 8, 0, 0, -5, 0.6, 1),
      brochure: P(160, -130, 10, 0, 0, 6, 0.7, 1),
      offset: P(-55, -150, 12, 0, 0, -3, 0.82, 1),
      giftbox: P(240, 70, 14, 0, 0, 10, 0.6, 1),
      diaries: P(75, 45, 18, 0, 0, 3, 0.78, 1),
      cards: P(-140, 45, 22, 0, 0, -6, 0.74, 1),
      radiant: P(-40, 180, 28, 0, 0, -9, 0.74, 1),
      seal: P(-110, -55, 40, 0, 0, -16, 0.84, 1),
    },
  },
  {
    t: 1,
    world: { rx: 52, ry: 0, rz: -28, s: 0.92 },
    pose: {
      press: P(-235, -40, 4, 0, 0, -12, 0.62, 1),
      gifts: P(-215, 175, 6, 0, 0, 9, 0.56, 1),
      stationery: P(150, 205, 8, 0, 0, -5, 0.6, 1),
      brochure: P(160, -130, 10, 0, 0, 6, 0.7, 1),
      offset: P(-55, -150, 12, 0, 0, -3, 0.82, 1),
      giftbox: P(240, 70, 14, 0, 0, 10, 0.6, 1),
      diaries: P(75, 45, 18, 0, 0, 3, 0.78, 1),
      cards: P(-140, 45, 22, 0, 0, -6, 0.74, 1),
      radiant: P(-40, 180, 28, 0, 0, -9, 0.74, 1),
      seal: P(-110, -55, 40, 0, 0, -16, 0.84, 1),
    },
  },
];

/** where the scene rests for each stage (times in FRAMES) */
const SCENE_AT = [0.08, 0.51, 0.94];

const ease = (u: number) => u * u * (3 - 2 * u);
const mix = (a: number, b: number, u: number) => a + (b - a) * u;

function sample(t: number) {
  const f = FRAMES;
  if (t <= f[0].t) return f[0];
  if (t >= f[f.length - 1].t) return f[f.length - 1];
  let i = 0;
  while (t > f[i + 1].t) i++;
  const a = f[i];
  const b = f[i + 1];
  const u = ease((t - a.t) / (b.t - a.t));
  const world = {
    rx: mix(a.world.rx, b.world.rx, u),
    ry: mix(a.world.ry, b.world.ry, u),
    rz: mix(a.world.rz, b.world.rz, u),
    s: mix(a.world.s, b.world.s, u),
  };
  const pose = {} as Record<Key, Pose>;
  for (const k of KEYS) {
    const pa = a.pose[k];
    const pb = b.pose[k];
    pose[k] = {
      x: mix(pa.x, pb.x, u),
      y: mix(pa.y, pb.y, u),
      z: mix(pa.z, pb.z, u),
      rx: mix(pa.rx, pb.rx, u),
      ry: mix(pa.ry, pb.ry, u),
      rz: mix(pa.rz, pb.rz, u),
      s: mix(pa.s, pb.s, u),
      o: mix(pa.o, pb.o, u),
    };
  }
  return { world, pose };
}

const captions = [
  { small: "Stage 01 · Print", text: "Visiting cards & stationery" },
  { small: "Stage 02 · Gifts", text: "Undated diaries & gift sets" },
  { small: "Stage 03 · Grow", text: "Every job, ready on time" },
];

export function HeroPhotoScene() {
  const { active, stage, subscribe } = useHeroScroll();
  const current = active ? stage : 0;
  const box = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const objs = useRef<Partial<Record<Key, HTMLDivElement | null>>>({});

  // fit the 560 × 560 scene into the space available
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const narrow = width < 600;
      const fit = Math.min(width / (narrow ? 600 : 700), height / (narrow ? 520 : 620), 1.05);
      el.style.setProperty("--s", String(Math.max(0.4, fit)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // one scroll, one movement: every print travels in a single straight,
  // eased move from where it is now to its pose in the new stage
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    type State = ReturnType<typeof sample>;
    const rest: State[] = SCENE_AT.map((t) => sample(t));
    const lerp = (a: State, b: State, u: number): State => {
      const pose = {} as Record<Key, Pose>;
      for (const k of KEYS) {
        const pa = a.pose[k];
        const pb = b.pose[k];
        pose[k] = {
          x: mix(pa.x, pb.x, u),
          y: mix(pa.y, pb.y, u),
          z: mix(pa.z, pb.z, u),
          rx: mix(pa.rx, pb.rx, u),
          ry: mix(pa.ry, pb.ry, u),
          rz: mix(pa.rz, pb.rz, u),
          s: mix(pa.s, pb.s, u),
          o: mix(pa.o, pb.o, u),
        };
      }
      return {
        world: {
          rx: mix(a.world.rx, b.world.rx, u),
          ry: mix(a.world.ry, b.world.ry, u),
          rz: mix(a.world.rz, b.world.rz, u),
          s: mix(a.world.s, b.world.s, u),
        },
        pose,
      };
    };
    const inOut = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
    const DURATION = 950;

    let shown: State = reduce ? rest[0] : sample(0);
    let from: State = shown;
    let to: State = rest[0];
    let startAt = -1;
    let stageNow = 0;
    let tilt = { x: 0, y: 0 };
    let tiltNow = { x: 0, y: 0 };
    let raf = 0;
    let last = 0;

    const render = (time: number) => {
      raf = 0;
      if (startAt < 0) startAt = time;
      const u = reduce ? 1 : Math.min(1, (time - startAt) / DURATION);
      shown = u >= 1 ? to : lerp(from, to, inOut(u));
      const dt = last ? Math.min(0.1, (time - last) / 1000) : 1 / 60;
      last = time;
      const kt = 1 - Math.exp(-dt / 0.2);
      tiltNow = { x: tiltNow.x + (tilt.x - tiltNow.x) * kt, y: tiltNow.y + (tilt.y - tiltNow.y) * kt };
      const { world: wd, pose } = shown;
      if (world.current) {
        world.current.style.transform = `scale(${wd.s}) rotateX(${wd.rx - tiltNow.y * 6}deg) rotateY(${
          wd.ry + tiltNow.x * 8
        }deg) rotateZ(${wd.rz}deg)`;
      }
      for (const key of KEYS) {
        const el = objs.current[key];
        const p = pose[key];
        if (!el) continue;
        el.style.transform = `translate3d(${p.x}px, ${p.y}px, ${p.z}px) rotateX(${p.rx}deg) rotateY(${p.ry}deg) rotateZ(${p.rz}deg) scale(${p.s})`;
        el.style.setProperty("--o", p.o.toFixed(3));
        el.style.setProperty("--sheen", ((p.ry + wd.ry + tiltNow.x * 8) / 40).toFixed(3));
        el.style.visibility = p.o < 0.01 ? "hidden" : "visible";
      }
      const moving = u < 1 || Math.abs(tilt.x - tiltNow.x) > 0.002 || Math.abs(tilt.y - tiltNow.y) > 0.002;
      if (moving) raf = requestAnimationFrame(render);
      else last = 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    const unsubscribe = subscribe((_p, s) => {
      if (s === stageNow) return;
      stageNow = s;
      from = shown; // start from exactly where the prints are, even mid-move
      to = rest[s];
      startAt = -1;
      kick();
    });
    kick();

    // gentle pointer tilt on desktop
    const el = box.current;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const onMove = (e: PointerEvent) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      tilt = {
        x: Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)),
        y: Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1)),
      };
      kick();
    };
    const onLeave = () => {
      tilt = { x: 0, y: 0 };
      kick();
    };
    if (fine && !reduce && el) {
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
    }
    return () => {
      unsubscribe();
      cancelAnimationFrame(raf);
      el?.removeEventListener("pointermove", onMove);
      el?.removeEventListener("pointerleave", onLeave);
    };
  }, [subscribe]);

  const set = (k: Key) => (node: HTMLDivElement | null) => {
    objs.current[k] = node;
  };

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

      <div className={styles.numerals} aria-hidden="true">
        {["01", "02", "03"].map((n, i) => (
          <span key={n} data-on={i === current}>
            {n}
          </span>
        ))}
      </div>

      <div className={styles.sceneBox} ref={box} aria-hidden="true">
        <div className={styles.viewport}>
          <div className={styles.float}>
            <div className={styles.world} ref={world}>
              {PANELS.map((p) => (
                <div key={p.key} className={styles.obj} ref={set(p.key)}>
                  <div
                    className={styles.print}
                    data-kind={p.kind}
                    style={{ width: p.w, height: p.h, marginLeft: -p.w / 2, marginTop: -p.h / 2 }}
                  >
                    <Image src={p.src} alt="" fill sizes={`${Math.round(p.w * 1.6)}px`} className={styles.img} loading="eager" />
                    {p.tag && <span className={styles.tag}>{p.tag}</span>}
                  </div>
                </div>
              ))}

              {/* PA Printers seal sticker */}
              <div className={styles.obj} ref={set("seal")}>
                <div className={styles.seal}>
                  <Image src="/images/pa-logo.png" alt="" width={512} height={448} sizes="80px" loading="eager" />
                  <span>Quality · Fast · Friendly</span>
                  <svg className={styles.ring} viewBox="0 0 100 100" aria-hidden="true">
                    <defs>
                      <path id="pa-seal-ring" d="M50 50m-40 0a40 40 0 1 1 80 0a40 40 0 1 1-80 0" />
                    </defs>
                    <text>
                      <textPath href="#pa-seal-ring" textLength="250" lengthAdjust="spacing">
                        QUALITY · FAST · FRIENDLY · OFFSET &amp; DIGITAL ·
                      </textPath>
                    </text>
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <span className={styles.shadow} />
        </div>
      </div>

      <div className={styles.captions} aria-live="polite">
        {captions.map((c, i) => (
          <p key={c.text} className={styles.caption} data-on={i === current} aria-hidden={i !== current}>
            <small>{c.small}</small>
            {c.text}
          </p>
        ))}
      </div>
    </div>
  );
}
