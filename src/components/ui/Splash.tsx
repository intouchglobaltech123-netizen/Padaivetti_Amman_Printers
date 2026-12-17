"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./Splash.module.css";

/**
 * First-visit loading screen: a printer's output slot feeds out a fresh
 * sheet, printed in four colour passes (cyan, magenta, yellow, then black)
 * with the PA Printers mark. When the page is ready, the sheet is pulled
 * away and the screen lifts like a cover.
 */

/** the print plays at least this long, so it always reads as a print (ms) */
const MIN_SHOW = 2600;

export function Splash() {
  const [phase, setPhase] = useState<"show" | "hide" | "gone">("show");
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const t0 = performance.now();
    let raf = 0;
    const count = () => {
      const p = Math.min(100, Math.round(((performance.now() - t0) / (MIN_SHOW - 300)) * 100));
      setPct(p);
      if (p < 100) raf = requestAnimationFrame(count);
    };
    raf = requestAnimationFrame(count);

    const timers: number[] = [];
    const done = () => {
      const wait = Math.max(0, MIN_SHOW - (performance.now() - t0));
      timers.push(window.setTimeout(() => setPhase("hide"), wait));
      timers.push(window.setTimeout(() => setPhase("gone"), wait + 900));
    };
    if (document.readyState === "complete") done();
    else window.addEventListener("load", done, { once: true });
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener("load", done);
    };
  }, []);

  if (phase === "gone") return null;
  return (
    <div className={`${styles.screen} ${phase === "hide" ? styles.hide : ""}`} role="status" aria-live="polite">
      <div className={styles.press} aria-hidden="true">
        {/* the output slot of the machine */}
        <div className={styles.slot}>
          <span className={styles.led} />
          <span className={styles.label}>PA · Press 01</span>
          <span className={styles.mouth} />
        </div>

        {/* the sheet, fed out of the slot */}
        <div className={styles.feed}>
          <div className={styles.sheet}>
            <span className={styles.crop} />
            <div className={styles.print}>
              <Image src="/images/pa-logo.png" alt="" width={512} height={448} className={styles.logo} priority />
              <p className={styles.name}>
                <span className={styles.c}>PA Printers</span>
                <span className={styles.m}>PA Printers</span>
                <span className={styles.y}>PA Printers</span>
                <span className={styles.k}>PA Printers</span>
              </p>
              <p className={styles.tag}>Offset &amp; Digital Printing · Erode</p>
              <span className={styles.bar}>
                <i />
                <i />
                <i />
                <i />
              </span>
            </div>
            <span className={styles.head} />
          </div>
        </div>
      </div>

      <p className={styles.meter}>
        <b>Printing</b> <span>{String(pct).padStart(3, "\u2007")}%</span>
      </p>
      <span className="sr-only">Loading PA Printers…</span>
    </div>
  );
}
