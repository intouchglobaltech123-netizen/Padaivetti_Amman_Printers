"use client";

import { useEffect, useState } from "react";
import { ArrowRight, MessageSquare, PenLine, Printer, Truck, type LucideIcon } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { business, links, steps } from "@/data/site";
import h from "./heroes.module.css";
import s from "./HeroProcess.module.css";

const icons: LucideIcon[] = [MessageSquare, PenLine, Printer, Truck];

/** 13 · Four steps — the whole ordering journey, animated across the first screen. */
export function HeroProcess({ id = "top" }: { id?: string }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setActive((i) => (i + 1) % steps.length), 2200);
    return () => window.clearInterval(t);
  }, []);

  return (
    <section className={`${h.hero} ${s.hero}`} id={id} aria-labelledby={`${id}-title`}>
      <div className={`container ${s.inner}`}>
        <div className={`${s.copy} ${h.reveal}`}>
          <p className={h.eyebrow}>Four simple steps</p>
          <h1 id={`${id}-title`} className={`${h.title} ${s.title}`}>
            From your message to <span className={h.red}>printed and packed.</span>
          </h1>
          <div className={`${h.actions} ${s.actions}`}>
            <a href="#order" className="btn btn-primary">
              Start Step 1 <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={links.whatsapp} className={`btn ${s.wa}`} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} /> WhatsApp Us
            </a>
          </div>
        </div>

        <ol className={s.track} style={{ "--step": active } as React.CSSProperties}>
          <span className={s.line} aria-hidden="true">
            <span />
          </span>
          {steps.map((st, i) => {
            const Icon = icons[i];
            return (
              <li key={st.number} data-on={i <= active} data-current={i === active}>
                <span className={s.dot}>
                  <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className={s.num}>{st.number}</span>
                <span className={s.stepTitle}>{st.title}</span>
                <span className={s.stepText}>{st.text}</span>
              </li>
            );
          })}
        </ol>
        <p className={s.foot}>
          {business.hoursShort} · {business.phoneDisplay}
        </p>
      </div>
    </section>
  );
}
