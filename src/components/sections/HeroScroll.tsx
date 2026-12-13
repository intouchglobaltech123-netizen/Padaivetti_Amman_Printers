"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import styles from "./HeroScroll.module.css";

/**
 * Scroll-driven hero: the first screen stays pinned while the visitor steps
 * through three stages (print → diaries & gifts → grow your brand).
 *
 * It behaves like a stepped carousel rather than a long scrub:
 *  - a short scroll past a stage commits to the next one (no half states);
 *  - when scrolling stops, the page glides onto the committed stage;
 *  - past the last stage, the page simply carries on.
 */

type HeroScrollState = {
  /** false until JS runs, or when the screen is too short to pin */
  active: boolean;
  /** 0, 1 or 2 */
  stage: number;
  /** diary page 1–4 */
  page: number;
  goToStage: (stage: number) => void;
  goToPage: (page: number) => void;
  /** listen to scroll progress 0–1 and the committed stage (called every frame while scrolling) */
  subscribe: (fn: (p: number, stage: number) => void) => () => void;
};

const Ctx = createContext<HeroScrollState>({
  active: false,
  stage: 0,
  page: 1,
  goToStage: () => {},
  goToPage: () => {},
  subscribe: () => () => {},
});

export const useHeroScroll = () => useContext(Ctx);

/** where each stage rests, as scroll progress */
export const STAGE_AT = [0, 0.5, 1];
/** how far past a stage a scroll has to travel before the next stage takes over */
const COMMIT = 0.07;
/** pause after the last scroll event before settling onto a stage (ms) */
const SETTLE = 150;

const PAGE_AT = [0.08, 0.38, 0.58, 0.86];
const pageFor = (p: number) => (p < 0.3 ? 1 : p < 0.49 ? 2 : p < 0.68 ? 3 : 4);

export function HeroScroll({ children, solo = false }: { children: React.ReactNode; solo?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [stage, setStage] = useState(0);
  const [page, setPage] = useState(1);
  const listeners = useRef(new Set<(p: number, stage: number) => void>());
  const progress = useRef(0);
  const committed = useRef(0);
  const auto = useRef(false);
  /** the stage the visitor was resting on before the current scroll gesture */
  const anchor = useRef(0);

  /** scroll position (px from page top) for a given progress */
  const topFor = useCallback((p: number) => {
    const el = ref.current;
    const sticky = pin.current;
    if (!el || !sticky) return 0;
    const pinTop = parseFloat(getComputedStyle(sticky).top) || 0;
    const range = el.offsetHeight - sticky.offsetHeight;
    return el.getBoundingClientRect().top + window.scrollY - pinTop + range * p;
  }, []);

  useEffect(() => {
    const el = ref.current;
    const sticky = pin.current;
    if (!el || !sticky) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let idle = 0;
    let touching = false;

    const measure = () => {
      const pinTop = parseFloat(getComputedStyle(sticky).top) || 0;
      const range = el.offsetHeight - sticky.offsetHeight;
      if (range <= 1) return { p: 0, raw: 0, range: 0 };
      const raw = (pinTop - el.getBoundingClientRect().top) / range;
      return { p: Math.min(1, Math.max(0, raw)), raw, range };
    };

    const update = () => {
      raf = 0;
      const { p, raw } = measure();
      // a short scroll in either direction commits to the neighbouring stage,
      // and one gesture never moves more than one stage (no skipping)
      let s = committed.current;
      if (p > progress.current) while (s < 2 && p > STAGE_AT[s] + COMMIT) s++;
      else if (p < progress.current) while (s > 0 && p < STAGE_AT[s] - COMMIT) s--;
      if (raw > 0 && raw < 1) s = Math.min(anchor.current + 1, Math.max(anchor.current - 1, s));
      else s = raw >= 1 ? 2 : 0; // outside the pinned range (links, End key, long flicks)
      committed.current = s;
      progress.current = p;
      el.style.setProperty("--p", p.toFixed(4));
      listeners.current.forEach((fn) => fn(p, s));
      setStage(s);
      setPage(pageFor(p));
    };

    // glide onto the committed stage once scrolling stops
    const settle = () => {
      auto.current = false;
      if (touching) return;
      const { p, raw, range } = measure();
      const from = anchor.current;
      anchor.current = committed.current;
      if (reduce || !range) return;
      // a hard flick from an earlier stage that overshot the last one: come back to rest on it
      if (raw >= 0.999 && raw < 1.6 && from < 2) {
        auto.current = true;
        window.scrollTo({ top: topFor(1), behavior: "smooth" });
        return;
      }
      if (p <= 0.001 || p >= 0.999) return; // not pinned: leave the page alone
      const target = STAGE_AT[committed.current];
      if (Math.abs(p - target) * range < 2) return;
      auto.current = true;
      window.scrollTo({ top: topFor(target), behavior: "smooth" });
    };

    const later = () => {
      window.clearTimeout(idle);
      idle = window.setTimeout(settle, SETTLE);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
      later();
    };
    const onTouchStart = () => {
      touching = true;
      window.clearTimeout(idle);
    };
    const onTouchEnd = () => {
      touching = false;
      later();
    };

    setActive(true);
    const start = measure().p;
    committed.current = start > 0.75 ? 2 : start > 0.25 ? 1 : 0;
    anchor.current = committed.current;
    progress.current = start;
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [topFor]);

  const scrollToProgress = useCallback(
    (p: number) => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      auto.current = true;
      window.scrollTo({ top: topFor(p), behavior: reduce ? "auto" : "smooth" });
    },
    [topFor],
  );

  const value = useMemo<HeroScrollState>(
    () => ({
      active,
      stage,
      page,
      goToStage: (s) => {
        committed.current = s;
        anchor.current = s;
        scrollToProgress(STAGE_AT[s] ?? 0);
      },
      goToPage: (n) => scrollToProgress(PAGE_AT[n - 1] ?? 0),
      subscribe: (fn) => {
        listeners.current.add(fn);
        fn(progress.current, committed.current);
        return () => listeners.current.delete(fn);
      },
    }),
    [active, stage, page, scrollToProgress],
  );

  return (
    <Ctx.Provider value={value}>
      <div ref={ref} className={styles.scroller} data-active={active} data-stage={stage} data-hero-stage={stage}>
        <div ref={pin} className={styles.sticky} data-solo={solo || undefined}>
          {children}
        </div>
      </div>
    </Ctx.Provider>
  );
}
