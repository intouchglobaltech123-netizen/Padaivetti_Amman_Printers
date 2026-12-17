"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import styles from "./HeroScroll.module.css";

/**
 * Scroll-driven hero: the first screen stays pinned while the visitor steps
 * through three stages (print → diaries & gifts → grow your brand).
 *
 * It behaves like a stepper, not a long scrub:
 *  - while the hero is pinned, one scroll gesture (wheel notch or flick,
 *    trackpad swipe, touch swipe or arrow key) moves exactly one stage,
 *    and the rest of that gesture's momentum is swallowed;
 *  - after the last stage the next gesture scrolls the page on as normal,
 *    and scrolling back up from below steps back through the stages;
 *  - scrollbar drags and links fall back to resting on the nearest stage.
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
  /** listen to scroll progress 0–1 and the committed stage */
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
/** a step plays for at least this long before another can start (ms) */
const LOCK_MIN = 1100;
/** a gesture has ended once its events pause for this long (ms) */
const GESTURE_GAP = 450;
/** a touch swipe must travel this far to count (px) */
const SWIPE = 36;
/** pause after a native scroll before resting on the nearest stage (ms) */
const SETTLE = 160;

const PAGE_AT = [0.08, 0.38, 0.58, 0.86];
const pageFor = (p: number) => (p < 0.3 ? 1 : p < 0.49 ? 2 : p < 0.68 ? 3 : 4);
const nearest = (p: number) => (p < 0.25 ? 0 : p < 0.75 ? 1 : 2);

export function HeroScroll({
  children,
  solo = false,
  under = false,
  free = false,
}: {
  children: React.ReactNode;
  solo?: boolean;
  /** start at the very top of the page, behind a see-through header */
  under?: boolean;
  /** on phones, do not pin: the hero plays by itself and the page scrolls freely */
  free?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [stage, setStage] = useState(0);
  const [page, setPage] = useState(1);
  const listeners = useRef(new Set<(p: number, stage: number) => void>());
  const progress = useRef(0);
  const committed = useRef(0);

  /** scroll position (px from page top) for a given progress */
  const topFor = useCallback((p: number) => {
    const el = ref.current;
    const sticky = pin.current;
    if (!el || !sticky) return 0;
    const pinTop = parseFloat(getComputedStyle(sticky).top) || 0;
    const range = el.offsetHeight - sticky.offsetHeight;
    return el.getBoundingClientRect().top + window.scrollY - pinTop + range * p;
  }, []);

  /** show a stage and park the page exactly on it (no glide, no half states) */
  const show = useCallback(
    (s: number) => {
      committed.current = s;
      progress.current = STAGE_AT[s];
      ref.current?.style.setProperty("--p", STAGE_AT[s].toFixed(4));
      listeners.current.forEach((fn) => fn(STAGE_AT[s], s));
      setStage(s);
      setPage(pageFor(STAGE_AT[s]));
      window.scrollTo({ top: Math.round(topFor(STAGE_AT[s])), behavior: "instant" as ScrollBehavior });
    },
    [topFor],
  );

  useEffect(() => {
    const el = ref.current;
    const sticky = pin.current;
    if (!el || !sticky) return;
    let raf = 0;
    let idle = 0;
    let lockedUntil = 0;
    let lastInput = 0;
    let gestureUsed = false;
    let wasPinned = false;
    let touchY: number | null = null;
    let touchStepped = false;

    const measure = () => {
      const pinTop = parseFloat(getComputedStyle(sticky).top) || 0;
      const range = el.offsetHeight - sticky.offsetHeight;
      if (range <= 1) return { p: 0, raw: 0, range: 0 };
      const raw = (pinTop - el.getBoundingClientRect().top) / range;
      return { p: Math.min(1, Math.max(0, raw)), raw, range };
    };

    /** the hero is pinned on screen (with a pixel or two of slack) */
    const pinned = () => {
      const { raw, range } = measure();
      return range > 0 && raw > -2 / range && raw < 1 + 2 / range;
    };

    const update = () => {
      raf = 0;
      const { p, raw } = measure();
      const s = raw <= 0 ? 0 : raw >= 1 ? 2 : nearest(p);
      progress.current = p;
      el.style.setProperty("--p", p.toFixed(4));
      if (s !== committed.current) {
        committed.current = s;
        setStage(s);
      }
      listeners.current.forEach((fn) => fn(p, s));
      setPage(pageFor(p));
    };

    // native scrolls that end inside the hero (scrollbar drag) rest on the nearest stage
    const settle = () => {
      if (touchY !== null) return;
      const { p, raw, range } = measure();
      if (!range || raw <= 0.001 || raw >= 0.999) return;
      if (Math.abs(p - STAGE_AT[nearest(p)]) * range < 2) return;
      show(nearest(p));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
      window.clearTimeout(idle);
      idle = window.setTimeout(settle, SETTLE);
    };

    /** one gesture → one stage. Returns true when the gesture was used by the hero. */
    const step = (dir: 1 | -1, now: number) => {
      const s = committed.current;
      const next = s + dir;
      if (next < 0 || next > 2) return false; // past the ends: let the page scroll
      lockedUntil = now + LOCK_MIN;
      show(next);
      return true;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      // when the input happened (not when it was handled): stays accurate while a stage change renders
      const now = e.timeStamp || performance.now();
      const fresh = now - lastInput > GESTURE_GAP;
      lastInput = now;
      const isPinned = pinned();
      const entering = isPinned && !wasPinned;
      wasPinned = isPinned;
      if (fresh) gestureUsed = false;
      if (!isPinned) return;
      // a scroll arriving from below lands on the last stage and stops there
      if (entering && !fresh) {
        gestureUsed = true;
        lockedUntil = now + LOCK_MIN;
        e.preventDefault();
        show(measure().raw >= 0.5 ? 2 : 0);
        return;
      }
      // the rest of a gesture that already moved a stage, or one made while a step plays
      if (gestureUsed || now < lockedUntil) {
        gestureUsed = true;
        e.preventDefault();
        return;
      }
      if (Math.abs(e.deltaY) < 2) return;
      if (step(e.deltaY > 0 ? 1 : -1, now)) {
        gestureUsed = true;
        e.preventDefault();
      }
      // otherwise this is a scroll past the first or last stage: the page moves on
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      const down = ["ArrowDown", "PageDown", " "].includes(e.key) && !e.shiftKey;
      const up = ["ArrowUp", "PageUp"].includes(e.key) || (e.key === " " && e.shiftKey);
      if ((!down && !up) || !pinned()) return;
      const now = e.timeStamp || performance.now();
      if (now < lockedUntil) {
        e.preventDefault();
        return;
      }
      if (step(down ? 1 : -1, now)) e.preventDefault();
    };

    const onTouchStart = (e: TouchEvent) => {
      touchY = pinned() ? (e.touches[0]?.clientY ?? null) : null;
      touchStepped = false;
      window.clearTimeout(idle);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (touchY === null) return;
      const dy = touchY - (e.touches[0]?.clientY ?? touchY);
      const dir = dy > 0 ? 1 : -1;
      const s = committed.current;
      const atEnd = (dir > 0 && s === 2) || (dir < 0 && s === 0);
      const now = e.timeStamp || performance.now();
      if (touchStepped || now < lockedUntil) {
        if (e.cancelable) e.preventDefault();
        return;
      }
      if (atEnd) return; // let the page scroll on
      if (e.cancelable) e.preventDefault();
      if (Math.abs(dy) >= SWIPE) {
        touchStepped = step(dir, now);
      }
    };
    const onTouchEnd = () => {
      touchY = null;
      touchStepped = false;
      window.clearTimeout(idle);
      idle = window.setTimeout(settle, SETTLE);
    };

    setActive(true);
    const start = measure();
    committed.current = start.raw >= 1 ? 2 : nearest(start.p);
    progress.current = start.p;
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [topFor, show]);

  const scrollToProgress = useCallback(
    (p: number) => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: topFor(p), behavior: reduce ? "auto" : "smooth" });
    },
    [topFor],
  );

  // stable, so scenes that listen are not torn down and restarted on every stage change
  const subscribe = useCallback((fn: (p: number, stage: number) => void) => {
    listeners.current.add(fn);
    fn(progress.current, committed.current);
    return () => {
      listeners.current.delete(fn);
    };
  }, []);

  const value = useMemo<HeroScrollState>(
    () => ({
      active,
      stage,
      page,
      goToStage: (s) => show(Math.max(0, Math.min(2, s))),
      goToPage: (n) => scrollToProgress(PAGE_AT[n - 1] ?? 0),
      subscribe,
    }),
    [active, stage, page, scrollToProgress, show, subscribe],
  );

  return (
    <Ctx.Provider value={value}>
      <div
        ref={ref}
        className={styles.scroller}
        data-active={active}
        data-stage={stage}
        data-hero-stage={stage}
        data-under={under || undefined}
        data-free={free || undefined}
      >
        <div ref={pin} className={styles.sticky} data-solo={solo || undefined}>
          {children}
        </div>
      </div>
    </Ctx.Provider>
  );
}
