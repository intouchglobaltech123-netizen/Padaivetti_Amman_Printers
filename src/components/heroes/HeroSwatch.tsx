"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { HeroScroll, useHeroScroll } from "@/components/sections/HeroScroll";
import { business, whatsappWith } from "@/data/site";
import s from "./HeroSwatch.module.css";

/**
 * 00 · Swatch book — a printer's colour guide on warm cream paper.
 *   01 Swatch: the guide stands closed
 *   02 Pick:   it fans open; tap any colour (bold CMYK to black & gold foil)
 *   03 Print:  the chosen swatch is pulled out and a diary appears printed
 *              in that colour, with a WhatsApp order that names it
 * One step per scroll. The chosen colour also tints the headline and glow.
 */

const SWATCHES = [
  { code: "PA 01", name: "PA Red", c: "#d10d25", ink: "#b30b20" },
  { code: "PA 02", name: "Saffron", c: "#f08a1c", ink: "#b85f00" },
  { code: "PA 03", name: "Marigold", c: "#f2c230", ink: "#a87a00" },
  { code: "PA 04", name: "Leaf", c: "#2e9e5b", ink: "#22804a" },
  { code: "PA 05", name: "Teal", c: "#1596b5", ink: "#0f7891" },
  { code: "PA 06", name: "Royal", c: "#2149c1", ink: "#2149c1" },
  { code: "PA 07", name: "Navy", c: "#0b2a63", ink: "#0b2a63" },
  { code: "PA 08", name: "Black & Gold", c: "#16130f", ink: "#9a7426", foil: true },
] as const;

const TINTS = [100, 80, 60, 40, 22];

const steps = [
  {
    no: "01",
    label: "Swatch",
    kicker: "Est. 2025 · Offset & digital printing, Erode",
    title: ["Every colour,", "printed", "exactly right."],
    accent: 2,
    lead: "Your brand colours matched on every sheet: cards, diaries, invitations and more.",
  },
  {
    no: "02",
    label: "Pick",
    kicker: "Open the swatch book",
    title: ["Pick a colour.", "We match it,", "ink for ink."],
    accent: 1,
    lead: "Tap any swatch, from bold CMYK brights to black and gold foil.",
  },
  {
    no: "03",
    label: "Print",
    kicker: "Matched · printed · delivered",
    title: ["Your colour,", "on paper,", "in your hands."],
    accent: 0,
    lead: "Order diaries, cards or invitations in your colour on WhatsApp.",
  },
];

function Diary({ name }: { name: string }) {
  return (
    <div className={s.diary}>
      <span className={s.pages} />
      <span className={s.cover}>
        <span className={s.spine} />
        <span className={s.emboss}>
          <b>PA</b>
        </span>
        <span className={s.coverTitle}>Diary 2027</span>
        <span className={s.coverSub}>{business.name}</span>
        <span className={s.band} />
        <span className={s.sheen} />
      </span>
      <span className={s.ribbon} />
      <span className={s.tag}>
        <i />
        {name}
      </span>
    </div>
  );
}

function SwatchBook({ id }: { id: string }) {
  const { active, stage, goToStage } = useHeroScroll();
  const current = active ? stage : 0;
  const [pick, setPick] = useState(0);
  const [touched, setTouched] = useState(false);

  // until the visitor picks, the open guide gently cycles through the colours
  useEffect(() => {
    if (touched || current !== 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setPick((p) => (p + 1) % SWATCHES.length), 1400);
    return () => window.clearInterval(t);
  }, [current, touched]);

  const sw = SWATCHES[pick];
  const choose = (i: number) => {
    setPick(i);
    setTouched(true);
  };
  const order = whatsappWith(
    [
      "Hello PA Printers, I would like to print in this colour.",
      `Colour: ${sw.name} (${sw.code}${"foil" in sw ? ", gold foil" : `, ${sw.c}`})`,
      "Item (diary / cards / invitation): ",
      "Quantity: ",
    ].join("\n"),
  );

  return (
    <section
      className={s.hero}
      id={id}
      aria-labelledby={`${id}-title`}
      data-step={current}
      data-foil={"foil" in sw}
      data-header-tint="#f4ede0"
      style={{ "--c": sw.c, "--ink": sw.ink } as React.CSSProperties}
    >
      <span className={s.paper} aria-hidden="true" />
      <span className={s.glow} aria-hidden="true" />
      <span className={`${s.crop} ${s.cropTL}`} aria-hidden="true" />
      <span className={`${s.crop} ${s.cropBR}`} aria-hidden="true" />
      <span className={s.colorBar} aria-hidden="true">
        {SWATCHES.map((x) => (
          <i key={x.code} style={{ background: x.c }} />
        ))}
      </span>

      <div className={`container ${s.inner}`}>
        <div className={s.copy}>
          <h1 id={`${id}-title`} className="sr-only">
            {business.name} — colour-matched offset &amp; digital printing in Erode
          </h1>
          <div className={s.slides}>
            {steps.map((st, i) => (
              <div key={st.no} className={s.slide} data-on={i === current} aria-hidden={i !== current}>
                <p className={s.kicker}>{st.kicker}</p>
                <p className={s.title}>
                  {st.title.map((line, j) => (
                    <span key={line} className={s.lineWrap} style={{ "--j": j } as React.CSSProperties}>
                      <span className={j === st.accent ? s.accent : undefined}>{line}</span>
                    </span>
                  ))}
                </p>
                <p className={s.lead}>{st.lead}</p>
              </div>
            ))}
          </div>

          <div className={s.picker} role="radiogroup" aria-label="Choose a print colour">
            {SWATCHES.map((x, i) => (
              <button
                key={x.code}
                type="button"
                role="radio"
                aria-checked={pick === i}
                aria-label={x.name}
                title={x.name}
                className={s.dot}
                data-foil={"foil" in x}
                style={{ "--c": x.c } as React.CSSProperties}
                onClick={() => choose(i)}
              />
            ))}
            <span className={s.picked}>
              <b>{sw.name}</b>
              <small>{"foil" in sw ? "Gold foil" : sw.c.toUpperCase()}</small>
            </span>
          </div>

          <div className={s.actions}>
            <a href={order} className={`btn ${s.order}`} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} /> Print in {sw.name}
            </a>
            <a href="#work" className={`btn ${s.ghost}`}>
              Our Work <ArrowRight size={18} aria-hidden="true" />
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

        <div className={s.stage}>
          <div className={s.fan}>
            {SWATCHES.map((x, i) => (
              <button
                key={x.code}
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                className={s.strip}
                data-picked={pick === i}
                data-foil={"foil" in x}
                style={{ "--i": i, "--c": x.c } as React.CSSProperties}
                onClick={() => choose(i)}
              >
                <span className={s.chips}>
                  {TINTS.map((t) => (
                    <i key={t} style={{ "--t": `${t}%` } as React.CSSProperties} />
                  ))}
                </span>
                <span className={s.label}>
                  <b>{x.code}</b>
                  <small>{x.name}</small>
                </span>
              </button>
            ))}
            <span className={s.rivet} aria-hidden="true" />
          </div>
          <div className={s.print} aria-hidden="true">
            <Diary name={sw.name} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function HeroSwatch({ id = "top" }: { id?: string }) {
  return (
    <HeroScroll solo>
      <SwatchBook id={id} />
    </HeroScroll>
  );
}
