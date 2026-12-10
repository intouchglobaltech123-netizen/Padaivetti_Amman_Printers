"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, MoveHorizontal } from "lucide-react";
import { business, workItems } from "@/data/site";
import h from "./heroes.module.css";
import s from "./HeroCompare.module.css";

/** 11 · Idea → print — drag to compare a rough sketch with the finished printed card. */
export function HeroCompare({ id = "top" }: { id?: string }) {
  const [pct, setPct] = useState(55);
  const job = workItems.find((w) => w.id === "radiant") ?? workItems[0];

  return (
    <section className={`${h.hero} ${s.hero}`} id={id} aria-labelledby={`${id}-title`}>
      <div className={`container ${s.inner}`}>
        <div className={`${s.copy} ${h.reveal}`}>
          <p className={h.eyebrow}>From your idea · to our press</p>
          <h1 id={`${id}-title`} className={`${h.title} ${s.title}`}>
            Bring a sketch. <span className={h.red}>Leave with a brand.</span>
          </h1>
          <p className={s.lead}>
            We design, proof and print. Drag the handle to see a rough idea become a finished card for {job.title}.
          </p>
          <div className={h.actions}>
            <a href="#order" className="btn btn-primary">
              Share Your Idea <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#how-it-works" className="btn btn-outline">
              How It Works
            </a>
          </div>
        </div>

        <div className={s.compare} style={{ "--pct": `${pct}%` } as React.CSSProperties}>
          {/* finished print */}
          <div className={s.after}>
            <Image src={job.photo.src} alt={job.photo.alt} fill sizes="(max-width: 760px) 92vw, 560px" />
            <span className={`${s.badge} ${s.badgeAfter}`}>Printed</span>
          </div>

          {/* the idea, as a pencil wireframe */}
          <div className={s.before} aria-hidden="true">
            <svg viewBox="0 0 560 380" preserveAspectRatio="xMidYMid slice">
              <rect width="560" height="380" fill="#fbf8f1" />
              <g fill="none" stroke="#56627a" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="1 0">
                <rect x="70" y="70" width="420" height="240" rx="10" strokeDasharray="6 6" />
                <circle cx="420" cy="140" r="34" />
                <path d="M404 128c6 18 26 18 32 0" />
                <path d="M110 120h170M110 150h130" strokeWidth="5" />
                <path d="M110 200h200M110 222h150" />
                <path d="M110 270c80-6 150 10 260-30 40-14 70-34 120-60" strokeDasharray="4 7" />
                <path d="M300 258l-14 30M330 248l-14 30" />
              </g>
              <text x="110" y="335" fill="#8a93a6" fontFamily="Georgia, serif" fontStyle="italic" fontSize="18">
                logo here? · phone · address · bold colours
              </text>
            </svg>
            <span className={`${s.badge} ${s.badgeBefore}`}>Your idea</span>
          </div>

          <span className={s.handle} aria-hidden="true">
            <MoveHorizontal size={18} />
          </span>
          <input
            className={s.range}
            type="range"
            min={0}
            max={100}
            value={pct}
            onChange={(e) => setPct(Number(e.target.value))}
            aria-label="Compare the sketch with the printed card"
          />
          <p className={s.note}>
            {business.name} · Proof before print, every time
          </p>
        </div>
      </div>
    </section>
  );
}
