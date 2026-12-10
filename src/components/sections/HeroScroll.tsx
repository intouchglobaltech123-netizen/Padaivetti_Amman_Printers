"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import styles from "./HeroScroll.module.css";

/**
 * Scroll-driven hero: the first screen stays pinned while the visitor scrolls
 * through three stages (print → diaries & gifts → grow your brand).
 * The diary turns its pages with the scroll, then the page carries on.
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
  /** listen to raw scroll progress 0–1 (called every animation frame while scrolling) */
  subscribe: (fn: (p: number) => void) => () => void;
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

const STAGE_AT = [0, 0.45, 0.88];
const PAGE_AT = [0.08, 0.38, 0.58, 0.86];

const stageFor = (p: number) => (p < 0.3 ? 0 : p < 0.68 ? 1 : 2);
const pageFor = (p: number) => (p < 0.3 ? 1 : p < 0.49 ? 2 : p < 0.68 ? 3 : 4);

export function HeroScroll({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [stage, setStage] = useState(0);
  const [page, setPage] = useState(1);
  const listeners = useRef(new Set<(p: number) => void>());
  const progress = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const total = el.offsetHeight - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total)) : 0;
      el.style.setProperty("--p", p.toFixed(4));
      progress.current = p;
      listeners.current.forEach((fn) => fn(p));
      setStage(stageFor(p));
      setPage(pageFor(p));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    setActive(true);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollToProgress = useCallback((p: number) => {
    const el = ref.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY + total * p;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  }, []);

  const value = useMemo<HeroScrollState>(
    () => ({
      active,
      stage,
      page,
      goToStage: (s) => scrollToProgress(STAGE_AT[s] ?? 0),
      goToPage: (n) => scrollToProgress(PAGE_AT[n - 1] ?? 0),
      subscribe: (fn) => {
        listeners.current.add(fn);
        fn(progress.current);
        return () => listeners.current.delete(fn);
      },
    }),
    [active, stage, page, scrollToProgress],
  );

  return (
    <Ctx.Provider value={value}>
      <div ref={ref} className={styles.scroller} data-active={active} data-stage={stage}>
        <div className={styles.sticky}>{children}</div>
      </div>
    </Ctx.Provider>
  );
}
