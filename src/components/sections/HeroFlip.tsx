"use client";

import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { business, whatsappWith } from "@/data/site";
import { HeroScroll, useHeroScroll } from "./HeroScroll";
import s from "./HeroFlip.module.css";

/**
 * Flip pad. The hero is a wire-bound wall calendar hung on the wall; every
 * page is one printed sheet. One scroll lifts the top sheet up and over the
 * binding (one movement) and the next sheet is underneath. Scrolling back
 * flips it down again. After the third sheet the page scrolls on as normal.
 */

const SHEETS = [
  {
    no: "01",
    kind: "Visiting cards",
    title: ["Cards people", "keep."],
    line: "Sharp print on thick card stock, matt or gloss, with your logo exactly as you designed it.",
    client: "Radiant Dental Clinic",
    img: { src: "/images/cut/radiant.webp", w: 800, h: 610 },
    tone: "cyan",
  },
  {
    no: "02",
    kind: "Calendars",
    title: ["On their wall", "all year."],
    line: "Daily, monthly and table calendars that keep your shop name in front of customers for twelve months.",
    client: "Sri Dhanalakshmi Jewellery",
    img: { src: "/images/cut/calendar.webp", w: 533, h: 800 },
    tone: "magenta",
  },
  {
    no: "03",
    kind: "Packaging",
    title: ["Boxes that open", "with your name."],
    line: "Custom printed card boxes and gift packs, cut, creased and folded to fit what goes inside.",
    client: "Skandha Trading Consultancy",
    img: { src: "/images/cut/cardbox.webp", w: 800, h: 586 },
    tone: "yellow",
  },
] as const;

const BAR = ["#00aeef", "#ec008c", "#ffe600", "#1a1a1a", "#7fd6f7", "#f57fc5", "#fff27f", "#8c8c8c"];

function Sheet({ sheet, i, current }: { sheet: (typeof SHEETS)[number]; i: number; current: number }) {
  const state = i < current ? "turned" : i === current ? "top" : "under";
  return (
    <div className={s.sheet} data-state={state} data-tone={sheet.tone} style={{ zIndex: 10 - i }} aria-hidden={i !== current}>
      {/* the printed front */}
      <div className={s.front}>
        <span className={s.holes} />
        <span className={`${s.crop} ${s.cTL}`} />
        <span className={`${s.crop} ${s.cTR}`} />
        <span className={`${s.crop} ${s.cBL}`} />
        <span className={`${s.crop} ${s.cBR}`} />

        <div className={s.body}>
          <div className={s.copy}>
            <p className={s.kind}>
              <b>{sheet.no}</b> {sheet.kind}
            </p>
            {i === 0 ? (
              <h1 className={s.title}>
                {sheet.title[0]} <em>{sheet.title[1]}</em>
              </h1>
            ) : (
              <h2 className={s.title}>
                {sheet.title[0]} <em>{sheet.title[1]}</em>
              </h2>
            )}
            <p className={s.line}>{sheet.line}</p>
            <p className={s.client}>
              Printed for <b>{sheet.client}</b>
            </p>
          </div>
          <div className={s.product}>
            <span className={s.productInner} style={{ "--r": sheet.img.w / sheet.img.h } as React.CSSProperties}>
              <Image src={sheet.img.src} alt={`${sheet.kind} printed for ${sheet.client}`} fill sizes="(max-width: 860px) 80vw, 42vw" className={s.photo} />
            </span>
          </div>
        </div>

        <div className={s.strip} aria-hidden="true">
          <span className={s.bar}>
            {BAR.map((c) => (
              <i key={c} style={{ background: c }} />
            ))}
          </span>
          <span className={s.slug}>
            {business.shortName} · Erode · sheet {sheet.no} / 03
          </span>
          <span className={s.reg} />
        </div>
      </div>
      {/* the plain back of the sheet, seen as it goes over */}
      <div className={s.back} />
    </div>
  );
}

function Pad({ id }: { id: string }) {
  const { active, stage, goToStage } = useHeroScroll();
  const current = active ? stage : 0;
  const sheet = SHEETS[current];
  const quote = whatsappWith(
    ["Hello PA Printers, I would like a quote.", `Item: ${sheet.kind}`, "Quantity: ", "Size / paper: "].join("\n"),
  );

  return (
    <section className={s.hero} id={id} data-stage={current} aria-label={`${business.shortName}: printing in Erode`}>
      <div className={s.wall} aria-hidden="true" />

      <div className={s.inner}>
        <div className={s.pad}>
          <span className={s.hook} aria-hidden="true" />
          <span className={s.wire} aria-hidden="true" />
          <div className={s.stack}>
            {SHEETS.map((sh, i) => (
              <Sheet key={sh.no} sheet={sh} i={i} current={current} />
            ))}
            <span className={s.board} aria-hidden="true" />
          </div>
          <span className={s.edges} data-left={2 - current} aria-hidden="true" />
        </div>

        <footer className={s.foot}>
          <nav className={s.tabs} aria-label="Hero pages">
            {SHEETS.map((sh, i) => (
              <button
                key={sh.no}
                type="button"
                data-on={i === current}
                aria-current={i === current ? "page" : undefined}
                onClick={() => goToStage(i)}
              >
                <b>{sh.no}</b> {sh.kind}
              </button>
            ))}
          </nav>
          <p className={s.hint} aria-hidden="true">
            <ChevronDown size={16} /> {current < 2 ? "Scroll to turn the page" : "Scroll on to see more"}
          </p>
          <div className={s.actions}>
            <a href={quote} className={`btn btn-primary ${s.cta}`} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} /> Get a quote
            </a>
            <a href="#work" className={`btn ${s.ghost}`}>
              Our work <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}

export function HeroFlip({ id = "top" }: { id?: string }) {
  return (
    <HeroScroll solo>
      <Pad id={id} />
    </HeroScroll>
  );
}
