"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { HeroScroll, useHeroScroll } from "@/components/sections/HeroScroll";
import { business, links } from "@/data/site";
import s from "./HeroProof.module.css";

/**
 * 00 · Proof sheet — how a print is really made, in three scrolls.
 *   01 Separate: a real photo splits into its cyan, magenta, yellow and black plates
 *   02 Register: the plates slide together and multiply back into full colour
 *   03 Print:    the sheet lies flat as a finished proof, with crop marks and an OK stamp
 * The plates are true CMYK separations of the photo, layered with multiply
 * blending, so the colour you see in step 2 is built from the four inks.
 */

const plates = [
  { k: "c", name: "Cyan" },
  { k: "m", name: "Magenta" },
  { k: "y", name: "Yellow" },
  { k: "k", name: "Black" },
] as const;

const steps = [
  {
    no: "01",
    label: "Separate",
    kicker: "Est. 2025 · Your ideas, perfectly printed",
    title: ["Four inks.", "One perfect", "colour."],
    accent: 2,
    lead: "Every job is separated into cyan, magenta, yellow and black — the four process inks behind every great print.",
  },
  {
    no: "02",
    label: "Register",
    kicker: "Precise colour on every sheet",
    title: ["Lined up", "to the very", "last dot."],
    accent: 2,
    lead: "The plates are registered to a fraction of a millimetre, so colours stay crisp, sharp and true.",
  },
  {
    no: "03",
    label: "Print",
    kicker: "Approved by you before we print",
    title: ["Proofed.", "Printed.", "On time."],
    accent: 2,
    lead: "You approve the proof, we print it and deliver on time — visiting cards, bill books, stickers and more, in Erode.",
  },
];

/** gold guilloche rosette (the engraving on fine stationery), drawn once as an image */
const ring = (n: number, rx: number, ry: number, step: number) =>
  Array.from({ length: n }, (_, i) => `<ellipse rx='${rx}' ry='${ry}' transform='rotate(${i * step})'/>`).join("");
const ROSETTE = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='-300 -300 600 600' width='1200' height='1200'>` +
    `<g fill='none' stroke='rgb(214,180,92)' stroke-width='.7'>` +
    `<g stroke-opacity='.42'>${ring(36, 282, 118, 5)}${ring(30, 168, 64, 6)}</g>` +
    `<g stroke-opacity='.6'><circle r='296'/><circle r='290'/></g></g></svg>`,
)}")`;

function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M12 1v22M1 12h22" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function Proof({ id }: { id: string }) {
  const { active, stage, goToStage } = useHeroScroll();
  const current = active ? stage : 0;
  const box = useRef<HTMLDivElement>(null);

  // scale the 640 × 560 sheet to the space available
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      el.style.setProperty("--fit", String(Math.max(0.4, Math.min(width / 640, height / 560, 1.15))));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section className={s.hero} id={id} aria-labelledby={`${id}-title`} data-step={current} data-header-dark>
      <span className={s.velvet} aria-hidden="true" />
      <span className={s.rosette} style={{ "--g": ROSETTE } as React.CSSProperties} aria-hidden="true" />
      <span className={s.rays} aria-hidden="true" />
      <span className={s.spot} aria-hidden="true" />
      <span className={s.dust} aria-hidden="true" />
      <span className={s.grid} aria-hidden="true" />
      <Mark className={`${s.corner} ${s.tl}`} />
      <Mark className={`${s.corner} ${s.tr}`} />

      <div className={`container ${s.inner}`}>
        {/* ── copy ── */}
        <div className={s.copy}>
          <h1 id={`${id}-title`} className="sr-only">
            {business.name} — offset &amp; digital printing in Erode
          </h1>
          <div className={s.slides}>
            {steps.map((st, i) => (
              <div key={st.no} className={s.slide} data-on={i === current} aria-hidden={i !== current}>
                <p className={s.kicker}>{st.kicker}</p>
                <p className={s.title}>
                  {st.title.map((line, j) => (
                    <span key={line} className={s.line} style={{ "--j": j } as React.CSSProperties}>
                      <span className={j === st.accent ? s.accent : undefined}>{line}</span>
                    </span>
                  ))}
                </p>
                <p className={s.lead}>{st.lead}</p>
              </div>
            ))}
          </div>

          <div className={s.actions}>
            <a href="#work" className="btn btn-primary">
              Explore Our Work <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={links.whatsapp} className={`btn ${s.wa}`} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} />
              <span>
                <span className={s.waLong}>Enquire on </span>WhatsApp
              </span>
            </a>
          </div>

          <nav className={s.steps} aria-label="Hero steps">
            {steps.map((st, i) => (
              <button
                key={st.no}
                type="button"
                data-state={i < current ? "done" : i === current ? "current" : "next"}
                aria-current={i === current ? "step" : undefined}
                onClick={() => goToStage(i)}
              >
                <b>{st.no}</b>
                {st.label}
              </button>
            ))}
          </nav>
        </div>

        {/* ── proof sheet ── */}
        <div className={s.visual} ref={box} aria-hidden="true">
          <div className={s.sheet}>
            <div className={s.plates}>
              {plates.map((p, i) => (
                <div key={p.k} className={s.plate} data-k={p.k} style={{ "--i": i } as React.CSSProperties}>
                  <Image
                    src={`/images/plates/cards-${p.k}.jpg`}
                    alt=""
                    fill
                    sizes="480px"
                    className={s.img}
                    loading="eager"
                  />
                  <Mark className={`${s.reg} ${s.regA}`} />
                  <Mark className={`${s.reg} ${s.regB}`} />
                  <span className={s.tag}>
                    <i />
                    {p.name}
                  </span>
                </div>
              ))}
              {/* the finished print */}
              <div className={s.final}>
                <Image src="/images/plates/cards-full.jpg" alt="" fill sizes="520px" className={s.img} loading="eager" />
              </div>
              <span className={s.crop} />
              <span className={s.stamp}>
                OK to print
                <small>PA Printers · Erode</small>
              </span>
            </div>

            <div className={s.bar}>
              {["c", "m", "y", "k", "cm", "my", "cy"].map((b) => (
                <i key={b} data-b={b} />
              ))}
              <span>PA-PROOF · 4/0 CMYK</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HeroProof({ id = "top" }: { id?: string }) {
  return (
    <HeroScroll solo>
      <Proof id={id} />
    </HeroScroll>
  );
}
