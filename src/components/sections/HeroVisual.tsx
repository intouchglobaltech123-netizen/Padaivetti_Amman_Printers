"use client";

import Image from "next/image";
import { Gift, IdCard, NotebookPen, Printer, type LucideIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { diaryPages, photos } from "@/data/site";
import { useHeroScroll } from "./HeroScroll";
import styles from "./HeroVisual.module.css";

const icons: Record<(typeof diaryPages)[number]["icon"], LucideIcon> = {
  printer: Printer,
  diary: NotebookPen,
  gift: Gift,
  card: IdCard,
};

const services = diaryPages.map((p) => ({ ...p, description: p.text }));

// Photos on the left-hand diary pages, one per service (swap in your own / AI-generated images in src/data/site.ts)
const pagePhotos = [photos.bookPrinting, photos.bookDiaries, photos.bookGifts, photos.bookStationery];
const shortNames = ["Printing", "Diaries", "Gifts", "Cards"];

/** Steps: 0 = closed cover, 1–4 = one service per spread. */
const STEPS = services.length + 1;
const DELAY = 3400;

/**
 * Hero visual: a 3D PAP diary that opens and turns its pages,
 * one spread per service (photo on the left, what we do on the right).
 */
export function HeroVisual() {
  const scroll = useHeroScroll();
  const [autoStep, setStep] = useState(0);
  const [opened, setOpened] = useState(false);
  // Pinned scroll hero: pages follow the scroll (the cover opens by itself on load)
  const step = scroll.active ? (opened ? scroll.page : 0) : autoStep;
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scroll.active) return;
    const id = window.setTimeout(() => setOpened(true), 700);
    return () => window.clearTimeout(id);
  }, [scroll.active]);

  // Auto-play (only when the scroll hero is not driving the pages)
  useEffect(() => {
    if (scroll.active || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep((s) => (s === 0 ? 1 : s));
      return;
    }
    const id = window.setTimeout(() => setStep((s) => (s + 1) % STEPS), autoStep === 0 ? 1600 : DELAY);
    return () => window.clearTimeout(id);
  }, [autoStep, paused, scroll.active]);

  // Gentle pointer tilt on desktop
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 2 - 1;
      const y = ((e.clientY - r.top) / r.height) * 2 - 1;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--tx", Math.max(-1, Math.min(1, x)).toFixed(3));
        el.style.setProperty("--ty", Math.max(-1, Math.min(1, y)).toFixed(3));
      });
    };
    const onLeave = () => {
      el.style.setProperty("--tx", "0");
      el.style.setProperty("--ty", "0");
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const { active: scrollActive, goToPage } = scroll;
  const go = useCallback(
    (s: number) => {
      if (scrollActive) {
        goToPage(s);
        return;
      }
      setStep(s);
      setPaused(true);
    },
    [scrollActive, goToPage],
  );

  const open = step > 0;
  const leaves = services.length + 1; // cover + 4 service pages

  return (
    <div
      className={styles.visual}
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <svg className={styles.bands} viewBox="0 0 600 320" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
        {[
          [0, "#D6B45C"],
          [6, "#FFFFFF"],
          [11, "#1596B5"],
          [30, "#D10D25"],
          [44, "#071C43"],
        ].map(([o, c], i) => (
          <g key={c} transform={`translate(${(o as number) * 0.55} ${o})`}>
            <path
              className={styles.band}
              style={{ "--d": `${0.3 + i * 0.09}s` } as React.CSSProperties}
              d="M600 30 C512 168 300 292 -10 322 L-10 420 L760 420 L760 30Z"
              fill={c as string}
            />
          </g>
        ))}
      </svg>

      <div className={styles.stage} aria-hidden="true">
        <div className={styles.shadow} data-open={open} />
        <div className={styles.book} data-open={open}>
          {/* inside of the back cover, under the right-hand pages */}
          <div className={styles.backCover} />
          <div className={styles.frontCover} data-open={open} />

          {Array.from({ length: leaves }, (_, i) => {
            const flipped = i < step;
            const z = flipped ? i + 1 : leaves - i;
            const service = services[i - 1];
            const Icon = service ? icons[service.icon] : null;
            const nextPhoto = pagePhotos[i];
            return (
              <div
                key={i}
                className={styles.leaf}
                data-flipped={flipped}
                style={{ zIndex: z, "--i": i } as React.CSSProperties}
              >
                {/* front (right-hand page) */}
                <div className={`${styles.face} ${styles.front} ${i === 0 ? styles.cover : styles.paper}`}>
                  {i === 0 ? (
                    <div className={styles.coverInner}>
                      <span className={styles.coverLogo}>
                        <Logo decorative />
                      </span>
                      <span className={styles.coverTitle}>What we print</span>
                      <span className={styles.coverRule} />
                      <span className={styles.coverSub}>Padaivetti Amman Printers · Erode</span>
                      <span className={styles.ribbon} />
                    </div>
                  ) : (
                    service &&
                    Icon && (
                      <div className={styles.pageInner}>
                        <span className={styles.pageNo}>0{i} / 04</span>
                        <span className={styles.pageIcon}>
                          <Icon strokeWidth={1.6} />
                        </span>
                        <span className={styles.pageTitle}>{service.title}</span>
                        <span className={styles.pageText}>{service.description}</span>
                        <span className={styles.pageLines} />
                      </div>
                    )
                  )}
                </div>
                {/* back (left-hand page once turned) */}
                <div className={`${styles.face} ${styles.back} ${styles.paper}`}>
                  {nextPhoto ? (
                    <div className={styles.photoPage}>
                      <Image src={nextPhoto.src} alt="" fill sizes="(max-width: 860px) 45vw, 300px" />
                    </div>
                  ) : (
                    <div className={styles.endPage}>
                      <Logo decorative />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* accessible controls: pick a service page */}
      <div className={styles.tabs} role="group" aria-label="Browse what we print">
        {services.map((s, i) => (
          <button
            key={s.title}
            type="button"
            className={styles.tab}
            aria-pressed={step === i + 1}
            aria-label={s.title}
            onClick={() => go(i + 1)}
          >
            <span className={styles.tabNo}>0{i + 1}</span>
            {shortNames[i]}
          </button>
        ))}
      </div>

    </div>
  );
}
