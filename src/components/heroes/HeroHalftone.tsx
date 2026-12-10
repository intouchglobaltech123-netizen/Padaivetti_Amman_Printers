"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { business, heroFilms } from "@/data/site";
import h from "./heroes.module.css";
import s from "./HeroHalftone.module.css";

/**
 * 19 · Live halftone — the press photo redrawn as halftone dots on a canvas.
 * Dots swell and turn red around the pointer (or a wandering spot on touch).
 */
export function HeroHalftone({ id = "top" }: { id?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const img = new window.Image();
    img.src = heroFilms.press.poster;

    let lum: Float32Array = new Float32Array(0);
    let cols = 0;
    let rows = 0;
    let step = 14;
    let w = 0;
    let hgt = 0;
    const spot = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    let raf = 0;
    let t0 = performance.now();

    const sample = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = cv.getBoundingClientRect();
      w = r.width;
      hgt = r.height;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(hgt * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      step = w < 600 ? 11 : 14;
      cols = Math.ceil(w / step) + 1;
      rows = Math.ceil(hgt / step) + 1;
      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      const o = off.getContext("2d");
      if (!o || !img.naturalWidth) return;
      // cover-fit the photo into the grid
      const scale = Math.max(cols / img.naturalWidth, rows / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      o.drawImage(img, (cols - dw) / 2, (rows - dh) / 2, dw, dh);
      const data = o.getImageData(0, 0, cols, rows).data;
      lum = new Float32Array(cols * rows);
      for (let i = 0; i < cols * rows; i++) {
        const p = i * 4;
        lum[i] = (0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2]) / 255;
      }
    };

    const draw = () => {
      raf = 0;
      ctx.clearRect(0, 0, w, hgt);
      spot.x += (spot.tx - spot.x) * 0.12;
      spot.y += (spot.ty - spot.y) * 0.12;
      const reach = Math.max(120, w * 0.14);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const L = lum[y * cols + x] ?? 0.5;
          const cx = x * step;
          const cy = y * step;
          const d = Math.hypot(cx - spot.x, cy - spot.y);
          const k = Math.max(0, 1 - d / reach);
          const r = (1 - L) * step * 0.55 + k * step * 0.35;
          if (r < 0.4) continue;
          ctx.fillStyle = k > 0.05 ? `rgba(209, 13, 37, ${0.35 + k * 0.65})` : "rgba(7, 28, 67, 0.85)";
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (Math.abs(spot.tx - spot.x) > 0.5 || Math.abs(spot.ty - spot.y) > 0.5) raf = requestAnimationFrame(draw);
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    // touch screens: a slow wandering spot
    let wander = 0;
    const roam = (t: number) => {
      const e = (t - t0) / 1000;
      spot.tx = w * (0.62 + 0.25 * Math.sin(e * 0.5));
      spot.ty = hgt * (0.5 + 0.3 * Math.sin(e * 0.37 + 1));
      kick();
      wander = requestAnimationFrame(roam);
    };

    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      spot.tx = e.clientX - r.left;
      spot.ty = e.clientY - r.top;
      kick();
    };
    const onLeave = () => {
      spot.tx = -9999;
      spot.ty = -9999;
      kick();
    };

    const start = () => {
      sample();
      draw();
      if (reduce) return;
      if (fine) {
        cv.parentElement?.addEventListener("pointermove", onMove);
        cv.parentElement?.addEventListener("pointerleave", onLeave);
      } else {
        t0 = performance.now();
        wander = requestAnimationFrame(roam);
      }
    };

    const ro = new ResizeObserver(() => {
      sample();
      draw();
    });
    img.onload = () => {
      start();
      ro.observe(cv);
    };

    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      cancelAnimationFrame(wander);
      cv.parentElement?.removeEventListener("pointermove", onMove);
      cv.parentElement?.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section className={`${h.hero} ${s.hero}`} id={id} aria-labelledby={`${id}-title`}>
      <canvas ref={canvas} className={s.canvas} aria-hidden="true" />
      <span className={s.fade} aria-hidden="true" />
      <div className={`container ${s.copy} ${h.reveal}`}>
        <p className={h.eyebrow}>Every image is made of dots</p>
        <h1 id={`${id}-title`} className={`${h.title} ${s.title}`}>
          We get every <span className={h.red}>dot</span> right.
        </h1>
        <p className={s.lead}>Move your mouse over the press. Sharp halftones, true colour, clean finishing. {business.promise}</p>
        <div className={h.actions}>
          <a href="#order" className="btn btn-primary">
            Start an Order <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href="#work" className="btn btn-outline">
            See Our Work
          </a>
        </div>
      </div>
    </section>
  );
}
