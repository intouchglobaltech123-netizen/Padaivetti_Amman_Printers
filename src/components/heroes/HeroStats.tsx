"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { business, services } from "@/data/site";
import h from "./heroes.module.css";
import s from "./HeroStats.module.css";

const stats = [
  { value: services.length, suffix: "+", label: "Printing services" },
  { value: 6, suffix: " days", label: "Open every week" },
  { value: 3, suffix: "", label: "Languages spoken" },
  { value: 3, suffix: " yrs", label: "Undated diary validity" },
];

/** Counts up once when first shown. */
function Count({ to }: { to: number }) {
  const [v, setV] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(to);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const u = Math.min(1, (t - start) / 1100);
        setV(Math.round(to * (1 - Math.pow(1 - u, 3))));
        if (u < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return <span ref={ref}>{v}</span>;
}

/** 12 · Big numbers — an outlined 2025 behind the headline and counting stats. */
export function HeroStats({ id = "top" }: { id?: string }) {
  return (
    <section className={`${h.hero} ${s.hero}`} id={id} aria-labelledby={`${id}-title`}>
      <span className={s.year} aria-hidden="true">
        {business.established}
      </span>
      <div className={`container ${s.inner}`}>
        <div className={`${s.copy} ${h.reveal}`}>
          <p className={h.eyebrow}>Since {business.established} · {business.address.city}</p>
          <h1 id={`${id}-title`} className={`${h.title} ${s.title}`}>
            A young press with <span className={h.red}>a sharp eye</span> for detail.
          </h1>
          <p className={s.lead}>{business.promise} Run by {business.proprietor}, a developer turned printer.</p>
          <div className={h.actions}>
            <a href="#order" className="btn btn-primary">
              Start an Order <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#about" className="btn btn-outline">
              Our Story
            </a>
          </div>
        </div>
        <dl className={s.stats}>
          {stats.map((st, i) => (
            <div key={st.label} className={h.reveal} style={{ animationDelay: `${0.1 + i * 0.08}s` }}>
              <dt>{st.label}</dt>
              <dd>
                <Count to={st.value} />
                <small>{st.suffix}</small>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
