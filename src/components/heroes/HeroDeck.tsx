"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { business, workItems } from "@/data/site";
import h from "./heroes.module.css";
import s from "./HeroDeck.module.css";

/** 10 · Card deck — real jobs stacked like a 3D deck that deals itself. */
export function HeroDeck({ id = "top" }: { id?: string }) {
  const [top, setTop] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = workItems.length;

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setTop((i) => (i + 1) % n), 3200);
    return () => window.clearTimeout(t);
  }, [top, paused, n]);

  const current = workItems[top];

  return (
    <section className={`${h.hero} ${s.hero}`} id={id} aria-labelledby={`${id}-title`}>
      <div className={`container ${s.inner}`}>
        <div className={`${s.copy} ${h.reveal}`}>
          <p className={h.eyebrow}>Real work · Real clients</p>
          <h1 id={`${id}-title`} className={`${h.title} ${s.title}`}>
            Every card in this deck was <span className={h.red}>printed by us.</span>
          </h1>
          <p className={s.lead}>
            {business.promise} From clinics to jewellers, Erode trusts {business.name}.
          </p>
          <div className={h.actions}>
            <a href="#order" className="btn btn-primary">
              Start an Order <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#work" className="btn btn-outline">
              All Work
            </a>
          </div>
        </div>

        <div className={s.deckWrap} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className={s.deck} aria-live="polite">
            {workItems.map((w, i) => {
              const pos = (i - top + n) % n; // 0 = front
              return (
                <figure
                  key={w.id}
                  className={s.card}
                  data-pos={Math.min(pos, 4)}
                  data-out={pos === n - 1}
                  aria-hidden={pos !== 0}
                >
                  <Image src={w.photo.src} alt={w.photo.alt} fill sizes="(max-width: 760px) 80vw, 380px" />
                </figure>
              );
            })}
          </div>
          <div className={s.caption}>
            <span>
              <small>{current.category}</small>
              {current.title}
            </span>
            <span className={s.nav}>
              <button type="button" aria-label="Previous job" onClick={() => setTop((i) => (i - 1 + n) % n)}>
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next job" onClick={() => setTop((i) => (i + 1) % n)}>
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
