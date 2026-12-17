"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappWith } from "@/data/site";
import { HeroScroll, useHeroScroll } from "./HeroScroll";
import { TrustHighlights } from "./TrustHighlights";
import Image from "next/image";
import s from "./HeroGift.module.css";

/**
 * Print → Cut → Fold, with a plant gift sleeve. The same printer slot as the
 * loading screen feeds out a printed sleeve sheet. One scroll = one step:
 *   01 we print it  – the printed sheet hangs out of the printer
 *   02 we cut it    – the die-cut waste drops away, the petal-topped sleeve is left
 *   03 we fold it   – the four panels wrap round into the sleeve, a sapling
 *                     rises out of it and the red ribbon is tied
 */

const STEPS = [
  { no: "01", verb: "We print it.", line: "Your artwork, printed sharp in full colour on our presses." },
  { no: "02", verb: "We cut it.", line: "Die-cut to the exact shape, clean edges, no waste left on." },
  { no: "03", verb: "We fold it.", line: "Creased, folded and tied: a plant gift your clients will keep." },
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

const AUTO = 3600;

/** one panel of the sleeve: printed outside, plain white board inside */
function Panel({ k }: { k: number | "tab" }) {
  const src = `/images/fold/panel-${k}.webp`;
  return (
    <div className={s.panel} data-k={k}>
      <span className={s.out}>
        <Image src={src} alt="" fill sizes="120px" />
      </span>
      <span className={s.in}>
        <Image src={src} alt="" fill sizes="120px" />
      </span>
    </div>
  );
}

function Gift() {
  const { active, stage, goToStage } = useHeroScroll();
  const phone = usePhone();
  const [auto, setAuto] = useState(0);
  const [autoKey, setAutoKey] = useState(0);
  const current = phone ? auto : active ? stage : 0;

  // scale the scene to fit the space it has
  const sceneRef = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(1);
  useLayoutEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    const fit = () => setK(Math.min(1.25, el.clientWidth / 600, el.clientHeight / 560));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!phone) return;
    let seen = true;
    const el = document.getElementById("top");
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.3 });
    if (el) io.observe(el);
    const id = window.setInterval(() => {
      if (seen && !document.hidden) setAuto((a) => (a + 1) % 3);
    }, AUTO);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, [phone, autoKey]);

  const step = STEPS[current];
  const quote = whatsappWith(
    ["Hello PA Printers, I'd like a quote for printed gift packaging.", "Item: ", "Quantity: ", "Size: "].join("\n"),
  );

  return (
    <section
      className={s.hero}
      id="top"
      aria-labelledby="top-title"
      data-stage={current}
      data-header-dark=""
      data-header-clear=""
    >
      <div className={s.bg} aria-hidden="true">
        {/* a real print hall, softly out of focus, behind everything */}
        <span className={s.photo}>
          <Image src="/images/press/hall.webp" alt="" fill sizes="100vw" priority />
        </span>
        <span className={s.tint} />
        <span className={s.beam} />
        <span className={s.halo} />
        <span className={s.floor} />
        <span className={s.vignette} />
      </div>

      <div className={s.copy}>
        <p className={s.eyebrow}>PA Printers · Offset &amp; digital printing · Erode</p>
        <h1 id="top-title" className={s.title}>
          From your design
          <br />
          to the <em>real thing.</em>
        </h1>

        <div className={s.steps} aria-live="polite">
          {STEPS.map((st, i) => (
            <div key={st.no} className={s.step} data-on={i === current} aria-hidden={i !== current}>
              <p className={s.stepNo}>{st.no} / 03</p>
              <p className={s.verb}>{st.verb}</p>
              <p className={s.line}>{st.line}</p>
            </div>
          ))}
        </div>

        <div className={s.actions}>
          <a href={quote} className={`btn btn-primary ${s.cta}`} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} /> Get a quote
          </a>
          <a href="#work" className={`btn ${s.ghost}`}>
            See our work <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* the printer and the job */}
      <div className={s.scene} ref={sceneRef} aria-hidden="true">
        <div className={s.machine}>
          <Image src="/images/press/printhead.webp" alt="" fill sizes="(max-width: 760px) 92vw, 600px" priority />
          <span className={s.mouth} />
        </div>

        <div className={s.fit} style={{ "--k": k } as React.CSSProperties}>
          <div className={s.job}>
            {/* the sheet the net was printed on; its waste drops away when cut */}
            <div className={s.sheet}>
              <span className={s.crop} />
              <p className={s.slug}>PA Printers · Plant gift sleeve · 1-up · 300 gsm card · gold foil + CMYK</p>
              <span className={s.bar}>
                {["#00aeef", "#ec008c", "#ffe600", "#111", "#7fd6f7", "#f57fc5", "#fff27f", "#888"].map((c) => (
                  <i key={c} style={{ background: c }} />
                ))}
              </span>
              <span className={s.reg} />
              <span className={`${s.reg} ${s.regR}`} />
            </div>

            <span className={s.shadow} />
            {/* the finished piece: the real plant gift we printed */}
            <div className={s.real}>
              <Image src="/images/cut/plantgift.webp" alt="" fill sizes="220px" />
            </div>
            {/* the sleeve: four petal-topped panels and a glue tab */}
            <div className={s.net}>
              {[0, 1, 2, 3].map((k) => (
                <Panel key={k} k={k} />
              ))}
              <Panel k="tab" />
            </div>
          </div>
        </div>
      </div>

      <nav className={s.rail} aria-label="Hero steps">
        {STEPS.map((st, i) => (
          <button
            key={st.no}
            type="button"
            data-on={i === current}
            aria-current={i === current ? "step" : undefined}
            onClick={() => {
              if (phone) {
                setAuto(i);
                setAutoKey((n) => n + 1);
              } else goToStage(i);
            }}
          >
            <b>{st.no}</b>
            <span>{["Print", "Cut", "Fold"][i]}</span>
          </button>
        ))}
      </nav>

      {/* why choose us, on the hero itself */}
      <div className={s.trust}>
        <TrustHighlights tone="royal" />
      </div>
    </section>
  );
}

export function HeroGift() {
  return (
    <HeroScroll solo under free>
      <Gift />
    </HeroScroll>
  );
}
