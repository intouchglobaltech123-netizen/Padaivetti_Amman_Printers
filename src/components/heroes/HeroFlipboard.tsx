"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { business } from "@/data/site";
import h from "./heroes.module.css";
import s from "./HeroFlipboard.module.css";

const WIDTH = 15;
const CHARS = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789&-.";
const jobs = [
  ["VISITING CARDS", "QTY 1000", "READY TODAY"],
  ["UNDATED DIARIES", "2027-2029", "BRANDED"],
  ["BILL BOOKS", "NUMBERED", "CARBONLESS"],
  ["TEMPLE NOTICES", "FESTIVAL", "ON TIME"],
  ["STICKERS", "CUSTOM CUT", "ANY SIZE"],
];

const pad = (t: string) => t.toUpperCase().padEnd(WIDTH, " ").slice(0, WIDTH);

/** One split-flap row that rolls each letter through the alphabet to its target. */
function FlapRow({ text, tone }: { text: string; tone?: "gold" | "white" }) {
  const target = pad(text);
  const [shown, setShown] = useState(target);
  const current = useRef(target);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      current.current = target;
      setShown(target);
      return;
    }
    const id = window.setInterval(() => {
      let done = true;
      const next = current.current
        .split("")
        .map((c, i) => {
          if (c === target[i]) return c;
          done = false;
          const k = CHARS.indexOf(c);
          return CHARS[(k + 1) % CHARS.length];
        })
        .join("");
      current.current = next;
      setShown(next);
      if (done) window.clearInterval(id);
    }, 45);
    return () => window.clearInterval(id);
  }, [target]);

  return (
    <span className={s.row} data-tone={tone}>
      {shown.split("").map((c, i) => (
        <span key={i} className={s.cell} data-flip={c !== target[i]}>
          <span>{c}</span>
        </span>
      ))}
    </span>
  );
}

/** 20 · Now printing — an airport-style split-flap board announcing jobs on the press. */
export function HeroFlipboard({ id = "top" }: { id?: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % jobs.length), 4200);
    return () => window.clearInterval(t);
  }, []);
  const [a, b, c] = jobs[i];

  return (
    <section className={`${h.hero} ${s.hero}`} id={id} aria-labelledby={`${id}-title`}>
      <div className={`container ${s.inner}`}>
        <div className={`${s.copy} ${h.reveal}`}>
          <p className={`${h.eyebrow} ${s.eyebrow}`}>Live on the press · {business.address.city}</p>
          <h1 id={`${id}-title`} className={`${h.title} ${s.title}`}>
            Your job could be <span>next on the board.</span>
          </h1>
          <p className={s.lead}>{business.promise} Open {business.hoursShort}.</p>
          <div className={h.actions}>
            <a href="#order" className="btn btn-primary">
              Book a Print Slot <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={`tel:${business.phoneE164}`} className={`btn ${s.light}`}>
              Call {business.phoneDisplay}
            </a>
          </div>
        </div>

        <div className={s.board} aria-live="polite" aria-label={`Now printing: ${a}, ${b}, ${c}`}>
          <div className={s.head}>
            <span>
              <i /> Now printing
            </span>
            <span>{business.name}</span>
          </div>
          <div className={s.rows} aria-hidden="true">
            <FlapRow text={a} tone="gold" />
            <FlapRow text={b} tone="white" />
            <FlapRow text={c} tone="white" />
          </div>
          <div className={s.foot} aria-hidden="true">
            <span>Gate 01 · Offset</span>
            <span>Gate 02 · Digital</span>
          </div>
        </div>
      </div>
    </section>
  );
}
