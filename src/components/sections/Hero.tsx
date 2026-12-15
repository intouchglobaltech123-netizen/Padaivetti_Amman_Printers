"use client";

import { Fragment, useEffect, useRef } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { business } from "@/data/site";
import { HeroVideo } from "./HeroVideo";
import { HeroScene } from "./HeroScene";
import { HeroPhotoScene } from "./HeroPhotoScene";
import { HeroVisual } from "./HeroVisual";
import { useHeroScroll } from "./HeroScroll";
import { GrandBackdrop } from "@/components/heroes/GrandBackdrop";
import styles from "./Hero.module.css";

const leadWords = ["Print", "that", "makes", "your", "brand"];

const capabilities = [
  { label: "Offset", suffix: " Printing" },
  { label: "Digital", suffix: " Printing" },
  { label: "Custom Print Solutions", suffix: "" },
];

/** Gold guilloche rosette, drawn once as an image so it costs nothing to animate */
const ring = (n: number, rx: number, ry: number, step: number) =>
  Array.from({ length: n }, (_, i) => `<ellipse rx='${rx}' ry='${ry}' transform='rotate(${i * step})'/>`).join("");
const GUILLOCHE = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='-300 -300 600 600' width='1200' height='1200'>` +
    `<g fill='none' stroke='rgb(176,140,52)' stroke-width='.7'>` +
    `<g stroke-opacity='.32'>${ring(36, 282, 118, 5)}${ring(30, 168, 64, 6)}</g>` +
    `<g stroke-opacity='.5'><circle r='296'/><circle r='290'/></g></g></svg>`,
)}")`;

/** The three scroll stages, shown as a small progress rail under the copy */
const steps = [{ label: "Print" }, { label: "Gifts" }, { label: "Grow" }];

function Word({ children, index }: { children: string; index: number }) {
  return (
    <span className={styles.word} style={{ "--i": index } as React.CSSProperties}>
      <span>{children}</span>
    </span>
  );
}

function Rise({ children, k }: { children: React.ReactNode; k: number }) {
  return (
    <span className={styles.rise} style={{ "--k": k } as React.CSSProperties}>
      {children}
    </span>
  );
}

/** Which visual sits beside the copy: AI film, 3D brand kit, 3D photo prints or the opening diary. */
export type HeroVisualKind = "video" | "3d" | "photo3d" | "diary";

export function Hero({
  visual = "video",
  id = "top",
  premium = false,
}: {
  visual?: HeroVisualKind;
  id?: string;
  /** the grand royal-sapphire edition: jewel backdrop, gold-foil type, framed prints and a navy header */
  premium?: boolean;
}) {
  const { active, stage, goToStage } = useHeroScroll();
  const glow = useRef<HTMLSpanElement>(null);

  // premium: a soft gold spotlight follows the pointer (desktop only)
  useEffect(() => {
    const el = glow.current;
    if (!premium || !el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const area = el.parentElement;
    if (!area) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = area.getBoundingClientRect();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--gx", `${e.clientX - r.left}px`);
        el.style.setProperty("--gy", `${e.clientY - r.top}px`);
        el.dataset.on = "true";
      });
    };
    const onLeave = () => {
      delete el.dataset.on;
    };
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, [premium]);
  const current = active ? stage : 0;
  const pos = (i: number) => (i === current ? "current" : i < current ? "past" : "next");
  const hidden = (i: number) => i !== current;

  return (
    <section
      className={styles.hero}
      id={id}
      aria-labelledby={`${id}-title`}
      data-tone={visual === "photo3d" || premium ? "midnight" : undefined}
      data-premium={premium || undefined}
      data-header-dark={premium || undefined}
    >
      {premium && <GrandBackdrop royal />}
      {premium && <span className={styles.glow} ref={glow} aria-hidden="true" />}
      <div className={styles.lux} aria-hidden="true">
        <span className={styles.luxTint} data-t="1" />
        <span className={styles.luxTint} data-t="2" />
        <span className={styles.luxTint} data-t="3" />
        <span className={styles.guilloche} style={{ "--g": GUILLOCHE } as React.CSSProperties} />
        <span className={styles.beam} />
        <span className={styles.dust} />
        <span className={`${styles.dust} ${styles.dustFar}`} />
        <span className={styles.grain} />
      </div>
      <div className={styles.halftone} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.copy}>
          <div className={styles.stack}>
            {/* 1 · Print */}
            <div className={styles.slide} data-pos={pos(0)} aria-hidden={hidden(0)} inert={hidden(0) || undefined}>
              <p className={`eyebrow ${styles.eyebrow}`}>Est. 2025 · Your ideas, perfectly printed</p>

              <h1 id={`${id}-title`} className={styles.title}>
                {leadWords.map((word, i) => (
                  <Fragment key={word}>
                    <Word index={i}>{word}</Word>{" "}
                  </Fragment>
                ))}
                <span className={styles.highlight}>
                  <Word index={5}>stand</Word> <Word index={6}>out.</Word>
                  <svg className={styles.underline} viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M4 13 C 70 5, 160 3, 296 8" pathLength={1} />
                  </svg>
                  {premium &&
                    [0, 1, 2].map((n) => (
                      <i key={n} className={styles.spark} style={{ "--s": n } as React.CSSProperties} aria-hidden="true" />
                    ))}
                </span>
              </h1>

              <p className={styles.lead}>
                Quality printing, fast and friendly.
                <span className={styles.leadMore}>
                  {" "}
                  From visiting cards to branded diaries, we deliver precise colour, high-resolution output and
                  consistent quality on every job.
                </span>
              </p>

              <div className={styles.actions}>
                <a href="#work" className="btn btn-primary">
                  Explore Our Work <ArrowRight size={18} aria-hidden="true" />
                </a>
                <a href="#order" className="btn btn-outline">
                  Start an Order <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>

              <ul className={styles.capabilities} aria-label="What we offer">
                {capabilities.map((c) => (
                  <li key={c.label}>
                    {c.label}
                    {c.suffix && <span className={styles.suffix}>{c.suffix}</span>}
                  </li>
                ))}
              </ul>
            </div>

            {/* 2 · Diaries & gifts */}
            <div className={styles.slide} data-pos={pos(1)} aria-hidden={hidden(1)} inert={hidden(1) || undefined}>
              <p className={`eyebrow ${styles.eyebrowStatic}`}>
                <Rise k={0}>Undated diaries · Corporate gifts</Rise>
              </p>
              <h2 className={styles.title}>
                <Rise k={1}>Gifts that carry</Rise>{" "}
                <Rise k={2}>
                  <span className={styles.red}>your logo.</span>
                </Rise>
              </h2>
              <p className={styles.leadStatic}>
                <Rise k={3}>Diaries valid 2027–2029, with branded pens and keychains.</Rise>
              </p>
              <div className={styles.actionsStatic}>
                <Rise k={4}>
                  <a href="#diaries" className="btn btn-primary">
                    See the Diaries <ArrowRight size={18} aria-hidden="true" />
                  </a>
                </Rise>
                <Rise k={5}>
                  <a href="#order" className="btn btn-outline">
                    Start an Order <ArrowRight size={18} aria-hidden="true" />
                  </a>
                </Rise>
              </div>
            </div>

            {/* 3 · Grow */}
            <div className={styles.slide} data-pos={pos(2)} aria-hidden={hidden(2)} inert={hidden(2) || undefined}>
              <p className={`eyebrow ${styles.eyebrowStatic}`}>
                <Rise k={0}>Cards · Bill books · Stickers</Rise>
              </p>
              <h2 className={`${styles.title} ${styles.grow}`}>
                <Rise k={1}>Design.</Rise> <Rise k={2}>Print.</Rise>{" "}
                <Rise k={3}>Brand.</Rise> <Rise k={4}>Grow.</Rise>
              </h2>
              <p className={styles.leadStatic}>
                <Rise k={5}>Open {business.hoursShort} in Erode.</Rise>
              </p>
              <div className={styles.actionsStatic}>
                <Rise k={6}>
                  <a href="#order" className="btn btn-primary">
                    Get a Quote <ArrowRight size={18} aria-hidden="true" />
                  </a>
                </Rise>
                <Rise k={7}>
                  <a href={`tel:${business.phoneE164}`} className="btn btn-outline">
                    <Phone size={17} aria-hidden="true" /> Call<span className={styles.callNumber}> {business.phoneDisplay}</span>
                  </a>
                </Rise>
              </div>
            </div>
          </div>

          {active && (
            <nav className={styles.rail} aria-label="Hero stages">
              {steps.map(({ label }, i) => (
                <button
                  key={label}
                  type="button"
                  className={styles.railStep}
                  data-state={i < current ? "done" : i === current ? "current" : "todo"}
                  aria-current={i === current ? "step" : undefined}
                  onClick={() => goToStage(i)}
                >
                  <span className={styles.railBar}>
                    <span />
                  </span>
                  <span className={styles.railLabel}>
                    0{i + 1} <b>{label}</b>
                  </span>
                </button>
              ))}
              <span className={styles.scrollHint} aria-hidden="true">
                Scroll
              </span>
            </nav>
          )}
        </div>

        {visual === "3d" ? <HeroScene /> : visual === "photo3d" ? <HeroPhotoScene /> : visual === "diary" ? <HeroVisual /> : <HeroVideo />}
      </div>
    </section>
  );
}
