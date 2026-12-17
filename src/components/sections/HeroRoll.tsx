"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { business, whatsappWith } from "@/data/site";
import { HeroScroll, useHeroScroll } from "./HeroScroll";
import { Dieline } from "./HeroDesignPrint";
import s from "./HeroRoll.module.css";

/**
 * Off the roll. A close-up of a large-format printer across the top of the
 * screen, with one long paper web hanging out of its slot. Three real jobs
 * are printed one after another on the web. One scroll = the printer feeds
 * the paper on by one job: visiting cards → calendars → packaging.
 */

const JOBS = [
  { no: "01", kind: "Visiting cards", client: "Radiant Dental Clinic", spec: "90 × 55 mm · 4-up" },
  { no: "02", kind: "Calendars", client: "Sri Dhanalakshmi Jewellery", spec: "Daily calendar · 2-up" },
  { no: "03", kind: "Packaging", client: "Skandha Trading Consultancy", spec: "Card box · die-cut net" },
] as const;

function usePhone() {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 760px)");
    const on = () => setPhone(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return phone;
}

const AUTO = 3800;

/** one printed job on the web, with its crop marks, slug line and colour bar */
function Job({ i }: { i: number }) {
  const job = JOBS[i % 3];
  return (
    <div className={s.job} data-job={job.no}>
      <p className={s.slug}>
        {business.shortName} · job {job.no}/03 · {job.client} · {job.spec}
      </p>
      <div className={s.art}>
        {job.no === "01" &&
          [0, 1, 2, 3].map((k) => (
            <span key={k} className={s.card}>
              <Image src="/images/dp/radiant-flat.webp" alt="" fill sizes="20vw" />
            </span>
          ))}
        {job.no === "02" &&
          [0, 1].map((k) => (
            <span key={k} className={s.cal}>
              <Image src="/images/dp/calendar-flat.webp" alt="" fill sizes="16vw" />
            </span>
          ))}
        {job.no === "03" && <Dieline className={s.box} />}
      </div>
      <span className={s.bar}>
        {["#00aeef", "#ec008c", "#ffe600", "#111", "#7fd6f7", "#f57fc5", "#fff27f", "#888"].map((c) => (
          <i key={c} style={{ background: c }} />
        ))}
      </span>
      <i className={s.reg} />
    </div>
  );
}

function Roll() {
  const { active, stage, goToStage } = useHeroScroll();
  const phone = usePhone();
  // phones loop: 0 → 1 → 2 → 3 (a second copy of job 1), then quietly back to 0
  const [auto, setAuto] = useState(0);
  const [snap, setSnap] = useState(false);
  const [autoKey, setAutoKey] = useState(0);
  const pos = phone ? auto : active ? stage : 0;
  const current = pos % 3;

  useEffect(() => {
    if (!phone) return;
    let seen = true;
    const el = document.getElementById("top");
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.3 });
    if (el) io.observe(el);
    const id = window.setInterval(() => {
      if (seen && !document.hidden) setAuto((a) => (a >= 3 ? 1 : a + 1));
    }, AUTO);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, [phone, autoKey]);

  // after the copy of job 1 has fed out, jump back to the real one without moving
  useEffect(() => {
    if (!phone || auto !== 3) return;
    const id = window.setTimeout(() => {
      setSnap(true);
      setAuto(0);
      requestAnimationFrame(() => requestAnimationFrame(() => setSnap(false)));
    }, 1500);
    return () => window.clearTimeout(id);
  }, [phone, auto]);

  const job = JOBS[current];
  const quote = whatsappWith(
    ["Hello PA Printers, I'd like a quote.", `Item: ${job.kind}`, "Quantity: ", "Size / paper: "].join("\n"),
  );

  return (
    <section
      className={s.hero}
      id="top"
      aria-labelledby="top-title"
      data-stage={current}
      data-header-dark=""
      data-header-clear=""
      style={{ "--pos": pos } as React.CSSProperties}
    >
      <div className={s.bg} aria-hidden="true" />

      {/* the paper web hanging out of the printer, jobs printed one after another */}
      <div className={s.web} aria-hidden="true">
        <div className={s.roll} data-snap={snap || undefined}>
          {[3, 2, 1, 0].map((i) => (
            <Job key={i} i={i} />
          ))}
        </div>
        <span className={s.fresh} />
        <span className={s.sheen} />
      </div>

      {/* the machine, across the top */}
      <div className={s.machine} aria-hidden="true">
        <Image src="/images/press/printhead.webp" alt="" fill sizes="100vw" priority />
        <span key={pos} className={s.led} />
      </div>

      <div className={s.copy}>
        <p className={s.eyebrow}>PA Printers · Offset &amp; digital printing · Erode</p>
        <h1 id="top-title" className={s.title}>
          Print that
          <br />
          leaves <em>a mark.</em>
        </h1>
        <p className={s.lede}>
          Cards, calendars, packaging and more, designed with you and printed in Erode.
        </p>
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
        {JOBS.map((g, i) => (
          <button
            key={g.no}
            type="button"
            data-on={i === current}
            aria-current={i === current ? "step" : undefined}
            onClick={() => {
              if (phone) {
                setAuto(i);
                setAutoKey((k) => k + 1);
              } else goToStage(i);
            }}
          >
            <b>{g.no}</b>
            <span>{g.kind}</span>
          </button>
        ))}
      </nav>
    </section>
  );
}

export function HeroRoll() {
  return (
    <HeroScroll solo under free>
      <Roll />
    </HeroScroll>
  );
}
