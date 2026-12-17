"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { business, whatsappWith } from "@/data/site";
import { HeroScroll, useHeroScroll } from "./HeroScroll";
import s from "./HeroPressSheet.module.css";

/**
 * Press sheet. The hero is a freshly printed sheet: crop marks, registration
 * marks and a colour bar at the edges, one huge word and the real product
 * standing in front of it. One scroll = one pass of the ink roller, which
 * sweeps across once and leaves the next job printed behind it.
 */

const JOBS = [
  {
    no: "01",
    word: "Cards",
    kind: "Visiting cards",
    client: "Radiant Dental Clinic",
    specs: ["Thick art card", "Matt or gloss finish", "One or both sides"],
    img: { src: "/images/cut/radiant.webp", w: 735, h: 562 },
  },
  {
    no: "02",
    word: "Calendars",
    kind: "Calendars",
    client: "Sri Dhanalakshmi Jewellery",
    specs: ["Daily, monthly & table", "Your logo on every page", "Bulk orders for customers"],
    img: { src: "/images/cut/calendar.webp", w: 541, h: 800 },
  },
  {
    no: "03",
    word: "Boxes",
    kind: "Packaging",
    client: "Skandha Trading Consultancy",
    specs: ["Custom card boxes", "Printed in full colour", "Cut and folded to size"],
    img: { src: "/images/cut/cardbox.webp", w: 777, h: 569 },
  },
] as const;

const BAR = ["#00aeef", "#ec008c", "#ffe600", "#111111", "#7fd6f7", "#f57fc5", "#fff27f", "#888888", "#d10d25", "#1f4fa3", "#2a9d48", "#d6b45c"];

function Sheet({ id }: { id: string }) {
  const { active, stage, goToStage } = useHeroScroll();
  const current = active ? stage : 0;

  // which sheet is on top, which one the roller is printing over, and the roller's direction
  const [view, setView] = useState({ cur: current, prev: -1, dir: 1, n: 0 });
  if (view.cur !== current) {
    setView({ cur: current, prev: view.cur, dir: current > view.cur ? 1 : -1, n: view.n + 1 });
  }

  const job = JOBS[current];
  const quote = whatsappWith(
    ["Hello PA Printers, I'd like a quote.", `Item: ${job.kind}`, "Quantity: ", "Size / paper: "].join("\n"),
  );

  return (
    <section
      className={s.hero}
      id={id}
      aria-labelledby={`${id}-title`}
      data-stage={current}
      data-dir={view.dir > 0 ? "fwd" : "back"}
    >
      {/* the printed sheets, one per job */}
      <div className={s.sheets} aria-hidden="true">
        {JOBS.map((j, i) => (
          <div
            key={j.no}
            className={s.sheet}
            data-job={j.no}
            data-state={i === view.cur ? (view.n > 0 ? "in" : "rest") : i === view.prev ? "under" : "off"}
          >
            <p className={s.slug}>
              {business.shortName} · Erode — sheet {j.no} / 03 — {j.kind} — 4/4 CMYK
            </p>
            <p className={s.word}>
              {j.word}
              <span>.</span>
            </p>
            <div className={s.product} style={{ "--r": j.img.w / j.img.h } as React.CSSProperties}>
              <Image src={j.img.src} alt="" fill sizes="(max-width: 860px) 80vw, 40vw" priority={i === 0} />
            </div>
            <div className={s.spec}>
              <p className={s.specNo}>
                Job {j.no} <span>/ 03</span>
              </p>
              <p className={s.specKind}>{j.kind}</p>
              <p className={s.specClient}>Printed for {j.client}</p>
              <ul>
                {j.specs.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
        {view.n > 0 && <span key={view.n} className={s.roller} />}
      </div>

      {/* press-sheet marks: crop marks, registration marks, colour bar */}
      <div className={s.marks} aria-hidden="true">
        <i className={s.cropTL} />
        <i className={s.cropTR} />
        <i className={s.cropBL} />
        <i className={s.cropBR} />
        <i className={s.regL} />
        <i className={s.regR} />
        <span className={s.bar}>
          {BAR.map((c) => (
            <b key={c} style={{ background: c }} />
          ))}
        </span>
      </div>

      {/* what stays put while the sheets change */}
      <div className={s.copy}>
        <p className={s.eyebrow}>Est. 2025 · Offset &amp; digital printing</p>
        <h1 id={`${id}-title`} className={s.title}>
          Printing that people <em>keep.</em>
        </h1>
        <p className={s.lede}>Cards, calendars, boxes and more, designed with you and printed in Erode.</p>
        <div className={s.actions}>
          <a href={quote} className={`btn btn-primary ${s.cta}`} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} /> Get a quote
          </a>
          <a href="#work" className={`btn ${s.ghost}`}>
            See our work <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>

      <nav className={s.rail} aria-label="Hero steps">
        {JOBS.map((j, i) => (
          <button
            key={j.no}
            type="button"
            data-on={i === current}
            aria-current={i === current ? "step" : undefined}
            onClick={() => goToStage(i)}
          >
            <b>{j.no}</b>
            <span>{j.kind}</span>
          </button>
        ))}
      </nav>
    </section>
  );
}

export function HeroPressSheet({ id = "top" }: { id?: string }) {
  return (
    <HeroScroll solo>
      <Sheet id={id} />
    </HeroScroll>
  );
}
