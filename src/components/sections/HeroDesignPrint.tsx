"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { business, whatsappWith } from "@/data/site";
import { HeroScroll, useHeroScroll } from "./HeroScroll";
import s from "./HeroDesignPrint.module.css";

/**
 * Design → Printed. A split screen: on the left, the flat artwork on a design
 * canvas (rulers, guides, crop marks, selection); on the right, the real
 * printed piece. One scroll moves to the next job: visiting card, calendar,
 * then a printed card box shown as its flat dieline.
 */

const JOBS = [
  {
    no: "01",
    kind: "Visiting cards",
    client: "Radiant Dental Clinic",
    line: "Designed with you, printed sharp on thick card.",
    file: "radiant-card_front.pdf",
    size: "90 × 55 mm",
    design: { src: "/images/dp/radiant-flat.webp", w: 900, h: 586 },
    printed: { src: "/images/cut/radiant.webp", w: 800, h: 610 },
  },
  {
    no: "02",
    kind: "Calendars",
    client: "Sri Dhanalakshmi Jewellery",
    line: "Branded 2027 daily calendars for your customers.",
    file: "dhanalakshmi-calendar-2027.pdf",
    size: "A4 portrait",
    design: { src: "/images/dp/calendar-flat.webp", w: 601, h: 900 },
    printed: { src: "/images/cut/calendar.webp", w: 533, h: 800 },
  },
  {
    no: "03",
    kind: "Packaging",
    client: "Skandha Trading Consultancy",
    line: "Custom-printed card boxes, cut and folded to fit.",
    file: "card-box_dieline.pdf",
    size: "Box net · 1 up",
    design: null,
    printed: { src: "/images/cut/cardbox.webp", w: 800, h: 586 },
  },
] as const;

/** the card box's flat dieline: base, four walls and glue tabs, in the box's stripe print */
export function Dieline({ className }: { className?: string } = {}) {
  return (
    <svg className={className ?? s.dieline} viewBox="30 48 360 204" role="img" aria-label="Flat box dieline with stripe print">
      <defs>
        <pattern id="dp-stripes" width="150" height="150" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <rect width="150" height="150" fill="#ffffff" />
          <rect x="0" width="22" height="150" fill="#25215a" />
          <rect x="22" width="9" height="150" fill="#1b9fd8" />
          <rect x="40" width="16" height="150" fill="#f6a623" />
          <rect x="56" width="8" height="150" fill="#ef7d22" />
          <rect x="96" width="26" height="150" fill="#25215a" />
          <rect x="122" width="10" height="150" fill="#1b9fd8" />
        </pattern>
      </defs>
      <g fill="url(#dp-stripes)" stroke="#ff4d7a" strokeWidth="1.4">
        <path d="M70 60 L130 60 L130 90 L290 90 L290 60 L350 60 L350 90 L380 90 L380 210 L350 210 L350 240 L290 240 L290 210 L130 210 L130 240 L70 240 L70 210 L40 210 L40 90 L70 90 Z" />
      </g>
      {/* glue tabs */}
      <g fill="#ffffff" stroke="#ff4d7a" strokeWidth="1.4">
        <path d="M130 60 L142 72 L278 72 L290 60" fill="none" />
        <path d="M130 240 L142 228 L278 228 L290 240" fill="none" />
      </g>
      {/* fold lines */}
      <g stroke="#23d5ff" strokeWidth="1.2" strokeDasharray="6 5" fill="none">
        <path d="M130 90 L130 210 M290 90 L290 210 M70 90 L350 90 M70 210 L350 210 M70 90 L70 210 M350 90 L350 210" />
      </g>
      <g fill="#7f8db3" fontSize="9" fontFamily="inherit" letterSpacing=".08em">
        <text x="186" y="153">BASE</text>
        <text x="186" y="78">WALL</text>
        <text x="186" y="228">WALL</text>
      </g>
    </svg>
  );
}

function Stage({ id }: { id: string }) {
  const { active, stage, goToStage } = useHeroScroll();
  const current = active ? stage : 0;
  const job = JOBS[current];
  const quote = whatsappWith(
    ["Hello PA Printers, I have a design to print.", `Item: ${job.kind}`, "Quantity: ", "Size / paper: "].join("\n"),
  );

  return (
    <section className={s.hero} id={id} aria-labelledby={`${id}-title`} data-stage={current}>
      <div className={s.halves} aria-hidden="true">
        <span className={s.left} />
        <span className={s.right} />
      </div>

      <div className={`container ${s.inner}`}>
        <header className={s.head}>
          <p className={s.eyebrow}>Est. 2025 · Offset &amp; digital printing, Erode</p>
          <h1 id={`${id}-title`} className={s.title}>
            <span className={s.tDesign}>Your design.</span>
            <span className={s.tPrint}>Printed perfectly.</span>
          </h1>
        </header>

        <div className={s.stage}>
          {/* the design canvas */}
          <div className={s.designSide}>
            <span className={s.sideLabel}>Your design</span>
            <div className={s.canvas} aria-hidden="true">
              <span className={s.rulerX} />
              <span className={s.rulerY} />
              {JOBS.map((j, i) => (
                <div key={j.no} className={s.slide} data-on={i === current}>
                  <div
                    className={s.artboard}
                    style={{ "--r": j.design ? j.design.w / j.design.h : 360 / 204 } as React.CSSProperties}
                  >
                    {j.design ? (
                      <Image src={j.design.src} alt="" fill sizes="(max-width: 860px) 70vw, 34vw" className={s.art} />
                    ) : (
                      <Dieline />
                    )}
                    <span className={s.crop} />
                    <span className={s.select}>
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className={s.dim}>{j.size}</span>
                  </div>
                  <span className={s.file}>{j.file}</span>
                </div>
              ))}
              <span className={s.guideV} />
              <span className={s.guideH} />
              <span className={s.swatches}>
                <i style={{ background: "#00aeef" }} />
                <i style={{ background: "#ec008c" }} />
                <i style={{ background: "#ffe600" }} />
                <i style={{ background: "#1a1a1a" }} />
                <b>CMYK · 300 dpi</b>
              </span>
            </div>
          </div>

          {/* the seam */}
          <div className={s.seam} aria-hidden="true">
            <span className={s.seamBadge}>
              <ArrowRight size={20} />
            </span>
          </div>

          {/* the printed piece */}
          <div className={s.printSide}>
            <span className={`${s.sideLabel} ${s.sideLabelDark}`}>Printed by {business.shortName}</span>
            <div className={s.table} aria-hidden="true">
              {JOBS.map((j, i) => (
                <div key={j.no} className={s.piece} data-on={i === current} data-job={j.no}>
                  <span className={s.pieceInner} style={{ "--r": j.printed.w / j.printed.h } as React.CSSProperties}>
                    <Image src={j.printed.src} alt="" fill sizes="(max-width: 860px) 70vw, 34vw" className={s.photo} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <footer className={s.foot}>
          <div className={s.meta} aria-live="polite">
            {JOBS.map((j, i) => (
              <div key={j.no} className={s.metaSlide} data-on={i === current} aria-hidden={i !== current}>
                <p className={s.kind}>
                  {j.no} · {j.kind}
                </p>
                <p className={s.client}>{j.client}</p>
                <p className={s.line}>{j.line}</p>
              </div>
            ))}
          </div>

          <nav className={s.rail} aria-label="Hero steps">
            {JOBS.map((j, i) => (
              <button
                key={j.no}
                type="button"
                data-state={i < current ? "done" : i === current ? "current" : "next"}
                aria-current={i === current ? "step" : undefined}
                onClick={() => goToStage(i)}
              >
                <span className={s.railBar} />
                <b>{j.no}</b> {j.kind}
              </button>
            ))}
          </nav>

          <div className={s.actions}>
            <a href={quote} className={`btn btn-primary ${s.cta}`} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} /> Send your design
            </a>
            <a href="#work" className={`btn ${s.ghost}`}>
              See our work <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}

export function HeroDesignPrint({ id = "top" }: { id?: string }) {
  return (
    <HeroScroll solo>
      <Stage id={id} />
    </HeroScroll>
  );
}
