"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { business } from "@/data/site";
import { useHeroScroll } from "./HeroScroll";
import v from "./HeroVisual.module.css";
import styles from "./HeroScene.module.css";

/**
 * Hero 3D scene — a PA Printers brand kit built from real CSS 3D boxes.
 * Scroll drives it through three stages:
 *   1 · Print  — a visiting card flips in front of its stack and a letterhead
 *   2 · Gifts  — the undated diary, pen and keychain take centre stage
 *   3 · Grow   — everything settles into a tidy flat-lay on the table
 * No libraries: transforms are interpolated from keyframes on every frame.
 */

type Pose = { x: number; y: number; z: number; rx: number; ry: number; rz: number; s: number; o: number };
type World = { rx: number; ry: number; rz: number; s: number };

const P = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1, o = 1): Pose => ({ x, y, z, rx, ry, rz, s, o });

const OBJECTS = ["letter", "card3", "card2", "card1", "sticker", "diary", "pen", "key"] as const;
type Obj = (typeof OBJECTS)[number];

/** keyframes along the scroll: t = progress (negative t = intro on load) */
const FRAMES: { t: number; world: World; pose: Record<Obj, Pose> }[] = [
  {
    t: -0.3, // intro: pieces float in from around the scene
    world: { rx: 14, ry: -34, rz: 0, s: 0.9 },
    pose: {
      letter: P(260, -260, -300, 0, -30, 20, 1, 0),
      card3: P(-320, 160, -200, 0, 0, -40, 1, 0),
      card2: P(-280, 220, -120, 0, 0, -30, 1, 0),
      card1: P(-60, 300, 200, 20, -60, -20, 1.1, 0),
      sticker: P(320, 260, 120, 0, 0, 60, 0.8, 0),
      diary: P(0, 460, -100, 30, 0, 0, 1, 0),
      pen: P(380, 200, 0, 0, 0, 40, 1, 0),
      key: P(-380, 200, 0, 0, 0, -40, 1, 0),
    },
  },
  {
    t: 0, // 1 · Print
    world: { rx: 8, ry: -16, rz: 0, s: 1 },
    pose: {
      letter: P(130, -55, -130, 0, -14, 7, 1, 1),
      card3: P(-70, 55, -20, 0, 0, -17, 1.02, 1),
      card2: P(-40, 34, 20, 0, 0, -9, 1.06, 1),
      card1: P(-6, 12, 70, 0, -8, -3, 1.12, 1),
      sticker: P(170, 150, 90, 0, 0, 12, 0.86, 1),
      diary: P(0, 430, -100, 30, 0, 0, 1, 0),
      pen: P(330, 160, 0, 0, 0, 40, 1, 0),
      key: P(-330, 160, 0, 0, 0, -40, 1, 0),
    },
  },
  {
    t: 0.24, // card flips to its back
    world: { rx: 10, ry: -6, rz: 0, s: 1 },
    pose: {
      letter: P(150, -70, -170, 0, -18, 9, 0.96, 1),
      card3: P(-90, 70, -40, 0, 0, -21, 1, 1),
      card2: P(-55, 46, 5, 0, 0, -12, 1.04, 1),
      card1: P(-6, 10, 90, 4, 172, 4, 1.14, 1),
      sticker: P(185, 160, 70, 0, 0, 22, 0.84, 1),
      diary: P(0, 380, -100, 26, 0, 0, 1, 0),
      pen: P(320, 150, 0, 0, 0, 40, 1, 0),
      key: P(-320, 150, 0, 0, 0, -40, 1, 0),
    },
  },
  {
    t: 0.44, // 2 · Gifts
    world: { rx: 10, ry: 18, rz: 0, s: 1 },
    pose: {
      letter: P(240, -40, -300, 0, -20, 10, 0.9, 0),
      card3: P(150, -170, -120, 0, 180, 18, 0.62, 0),
      card2: P(165, -150, -90, 0, 180, 12, 0.68, 1),
      card1: P(150, -165, -50, 0, 172, 6, 0.72, 1),
      sticker: P(-150, -150, 40, 0, 0, -14, 0.76, 1),
      diary: P(-18, 8, 40, 4, -24, -5, 1.12, 1),
      pen: P(140, 30, 110, 0, -10, 20, 1, 1),
      key: P(-178, 92, 120, 0, 14, -16, 1, 1),
    },
  },
  {
    t: 0.58, // gifts, held
    world: { rx: 12, ry: 26, rz: 0, s: 1 },
    pose: {
      letter: P(240, -40, -300, 0, -20, 10, 0.9, 0),
      card3: P(150, -170, -120, 0, 180, 18, 0.62, 0),
      card2: P(170, -155, -95, 0, 180, 13, 0.68, 1),
      card1: P(155, -170, -55, 0, 176, 8, 0.72, 1),
      sticker: P(-160, -160, 50, 0, 0, -20, 0.76, 1),
      diary: P(-18, 4, 50, 6, -34, -6, 1.12, 1),
      pen: P(146, 26, 120, 0, -14, 26, 1, 1),
      key: P(-182, 96, 130, 0, 22, -20, 1, 1),
    },
  },
  {
    t: 0.84, // 3 · Grow — flat-lay on the table
    world: { rx: 54, ry: 0, rz: -30, s: 0.92 },
    pose: {
      letter: P(-45, -39, 1, 0, 0, -3, 1, 1),
      card3: P(-123, 142, 4, 0, 0, 16, 0.78, 1),
      card2: P(-139, 120, 9, 0, 0, 4, 0.78, 1),
      card1: P(-156, 101, 14, 0, 180, -8, 0.78, 1),
      sticker: P(-176, -163, 2, 0, 0, -14, 0.8, 1),
      diary: P(123, 26, 18, 0, 0, 6, 1, 1),
      pen: P(45, 155, 8, 0, 0, -64, 1, 1),
      key: P(205, -150, 5, 0, 0, 22, 1, 1),
    },
  },
  {
    t: 1,
    world: { rx: 56, ry: 0, rz: -34, s: 0.94 },
    pose: {
      letter: P(-45, -39, 1, 0, 0, -3, 1, 1),
      card3: P(-123, 142, 4, 0, 0, 16, 0.78, 1),
      card2: P(-139, 120, 9, 0, 0, 4, 0.78, 1),
      card1: P(-156, 101, 14, 0, 180, -8, 0.78, 1),
      sticker: P(-176, -163, 2, 0, 0, -14, 0.8, 1),
      diary: P(123, 26, 18, 0, 0, 6, 1, 1),
      pen: P(45, 155, 8, 0, 0, -64, 1, 1),
      key: P(205, -150, 5, 0, 0, 22, 1, 1),
    },
  },
];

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
  const pose = {} as Record<Obj, Pose>;
  for (const k of OBJECTS) {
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

/* ── a 3D box made of six faces ── */
type BoxProps = {
  w: number;
  h: number;
  d: number;
  className?: string;
  front?: React.ReactNode;
  back?: React.ReactNode;
  sides?: string;
  edges?: string;
};

function Box({ w, h, d, className, front, back, sides, edges }: BoxProps) {
  const face = (fw: number, fh: number, t: string, cls: string, children?: React.ReactNode) => (
    <div
      className={`${styles.face} ${cls}`}
      style={{ width: fw, height: fh, left: (w - fw) / 2, top: (h - fh) / 2, transform: t }}
    >
      {children}
    </div>
  );
  return (
    <div className={`${styles.box} ${className ?? ""}`} style={{ width: w, height: h, marginLeft: -w / 2, marginTop: -h / 2 }}>
      {face(w, h, `translateZ(${d / 2}px)`, styles.front, front)}
      {face(w, h, `rotateY(180deg) translateZ(${d / 2}px)`, styles.back, back)}
      {face(d, h, `rotateY(90deg) translateZ(${w / 2}px)`, `${styles.side} ${sides ?? ""}`)}
      {face(d, h, `rotateY(-90deg) translateZ(${w / 2}px)`, `${styles.side} ${styles.dark} ${edges ?? sides ?? ""}`)}
      {face(w, d, `rotateX(90deg) translateZ(${h / 2}px)`, `${styles.side} ${styles.light} ${sides ?? ""}`)}
      {face(w, d, `rotateX(-90deg) translateZ(${h / 2}px)`, `${styles.side} ${styles.dark} ${sides ?? ""}`)}
    </div>
  );
}

function CardFront() {
  return (
    <div className={styles.cardFront}>
      <span className={styles.cardLogo}>
        <Image src="/images/pa-logo.png" alt="" width={512} height={448} sizes="80px" />
      </span>
      <span className={styles.cardName}>PA Printers</span>
      <span className={styles.cardRole}>Offset &amp; Digital Printing</span>
      <span className={styles.cardPhone}>{business.phoneDisplay}</span>
      <svg className={styles.cardBands} viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M200 0 C150 30 90 52 0 60 L200 60Z" fill="#071C43" />
        <path d="M200 6 C152 34 96 54 20 60 L200 60Z" fill="#D10D25" transform="translate(0 6)" />
        <path d="M200 12 C156 38 104 56 40 60 L200 60Z" fill="#1596B5" transform="translate(0 12)" />
      </svg>
    </div>
  );
}

function CardBack({ tone = "navy" }: { tone?: "navy" | "red" | "teal" }) {
  return (
    <div className={`${styles.cardBack} ${styles[tone]}`}>
      <span className={styles.cardBackLogo}>
        <Image src="/images/pa-logo.png" alt="" width={512} height={448} sizes="80px" />
      </span>
      <span className={styles.cardBackTag}>Your ideas, perfectly printed</span>
    </div>
  );
}

export function HeroScene() {
  const { subscribe } = useHeroScroll();
  const box = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const objs = useRef<Partial<Record<Obj, HTMLDivElement | null>>>({});

  // fit the 560 × 560 scene into the space available
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const narrow = width < 600;
      const fit = Math.min(width / (narrow ? 560 : 700), height / (narrow ? 500 : 620), 1.05);
      el.style.setProperty("--s", String(Math.max(0.4, fit)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // smooth, frame-by-frame scroll animation
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let target = 0;
    let current = reduce ? 0 : -0.3;
    let tilt = { x: 0, y: 0 };
    let tiltNow = { x: 0, y: 0 };
    let raf = 0;
    let started = false;

    const render = () => {
      raf = 0;
      const k = reduce ? 1 : started ? 0.12 : 0.045;
      current += (target - current) * k;
      tiltNow = { x: tiltNow.x + (tilt.x - tiltNow.x) * 0.08, y: tiltNow.y + (tilt.y - tiltNow.y) * 0.08 };
      if (Math.abs(target - current) < 0.0006) {
        current = target;
        started = true;
      }
      const { world: wd, pose } = sample(current);
      if (world.current) {
        world.current.style.transform = `scale(${wd.s}) rotateX(${wd.rx - tiltNow.y * 6}deg) rotateY(${
          wd.ry + tiltNow.x * 8
        }deg) rotateZ(${wd.rz}deg)`;
      }
      for (const key of OBJECTS) {
        const el = objs.current[key];
        const p = pose[key];
        if (!el) continue;
        el.style.transform = `translate3d(${p.x}px, ${p.y}px, ${p.z}px) rotateX(${p.rx}deg) rotateY(${p.ry}deg) rotateZ(${p.rz}deg) scale(${p.s})`;
        el.style.setProperty("--o", p.o.toFixed(3));
        el.style.visibility = p.o < 0.01 ? "hidden" : "visible";
      }
      const moving =
        Math.abs(target - current) > 0.0006 ||
        Math.abs(tilt.x - tiltNow.x) > 0.002 ||
        Math.abs(tilt.y - tiltNow.y) > 0.002;
      if (moving) raf = requestAnimationFrame(render);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    const unsubscribe = subscribe((p) => {
      target = p;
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

  const set = (k: Obj) => (node: HTMLDivElement | null) => {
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

      <div className={styles.sceneBox} ref={box} aria-hidden="true">
        <div className={styles.viewport}>
          <div className={styles.float}>
            <div className={styles.world} ref={world}>
              {/* letterhead */}
              <div className={styles.obj} ref={set("letter")}>
                <Box
                  w={236}
                  h={326}
                  d={2}
                  sides={styles.paperEdge}
                  front={
                    <div className={styles.letter}>
                      <span className={styles.letterTop} />
                      <span className={styles.letterLogo}>
                        <Image src="/images/pa-logo.png" alt="" width={512} height={448} sizes="60px" />
                      </span>
                      <span className={styles.letterHead}>PA Printers</span>
                      <span className={styles.letterSub}>Offset · Digital · Erode</span>
                      <span className={styles.letterLines}>
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className={styles.letterFoot} />
                    </div>
                  }
                  back={<div className={styles.paperBack} />}
                />
              </div>

              {/* visiting cards */}
              {(["card3", "card2", "card1"] as const).map((k, i) => (
                <div key={k} className={styles.obj} ref={set(k)}>
                  <Box
                    w={300}
                    h={172}
                    d={5}
                    sides={styles.cardEdge}
                    front={<CardFront />}
                    back={<CardBack tone={i === 0 ? "teal" : i === 1 ? "red" : "navy"} />}
                  />
                </div>
              ))}

              {/* round sticker */}
              <div className={styles.obj} ref={set("sticker")}>
                <Box
                  w={118}
                  h={118}
                  d={3}
                  className={styles.round}
                  sides={styles.stickerEdge}
                  front={
                    <div className={styles.sticker}>
                      <Image src="/images/pa-logo.png" alt="" width={512} height={448} sizes="80px" />
                      <span>Quality · Fast · Friendly</span>
                    </div>
                  }
                  back={<div className={styles.stickerBack} />}
                />
              </div>

              {/* undated diary */}
              <div className={styles.obj} ref={set("diary")}>
                <Box
                  w={226}
                  h={306}
                  d={36}
                  sides={styles.pages}
                  edges={styles.spine}
                  front={
                    <div className={styles.diary}>
                      <span className={styles.diaryFrame} />
                      <span className={styles.diaryLogo}>
                        <Image src="/images/pa-logo.png" alt="" width={512} height={448} sizes="90px" />
                      </span>
                      <span className={styles.diaryTitle}>Undated Diary</span>
                      <span className={styles.diaryYears}>2027 – 2029</span>
                      <span className={styles.diaryBand} />
                      <span className={styles.diaryRibbon} />
                    </div>
                  }
                  back={<div className={styles.diaryBack} />}
                />
              </div>

              {/* pen */}
              <div className={styles.obj} ref={set("pen")}>
                <Box
                  w={16}
                  h={250}
                  d={16}
                  sides={styles.penBody}
                  edges={styles.penBody}
                  front={
                    <div className={styles.pen}>
                      <span className={styles.penClip} />
                      <span className={styles.penBrand}>PA</span>
                    </div>
                  }
                  back={<div className={styles.pen} />}
                />
              </div>

              {/* keychain */}
              <div className={styles.obj} ref={set("key")}>
                <span className={styles.ring} />
                <Box
                  w={74}
                  h={128}
                  d={8}
                  sides={styles.keyEdge}
                  front={
                    <div className={styles.key}>
                      <span className={styles.keyHole} />
                      <span className={styles.keyMark}>PA</span>
                      <span className={styles.keyTag}>Printers</span>
                    </div>
                  }
                  back={<div className={styles.keyBack} />}
                />
              </div>
            </div>
          </div>
          <span className={styles.shadow} />
        </div>
      </div>

    </div>
  );
}
