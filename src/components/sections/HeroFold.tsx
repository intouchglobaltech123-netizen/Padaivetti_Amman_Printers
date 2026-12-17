"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappWith } from "@/data/site";
import { HeroScroll, useHeroScroll } from "./HeroScroll";
import s from "./HeroFold.module.css";

/**
 * Print → Cut → Fold. The same printer slot as the loading screen feeds out
 * a printed box sheet. One scroll = one step in the shop:
 *   01 we print it  – the printed sheet hangs out of the printer
 *   02 we cut it    – the die-cut waste drops away, the box net is left
 *   03 we fold it   – the net folds itself up into a real 3D box
 */

const STEPS = [
  { no: "01", verb: "We print it.", line: "Your artwork, printed sharp in full colour on our presses." },
  { no: "02", verb: "We cut it.", line: "Die-cut to the exact shape, clean edges, no waste left on." },
  { no: "03", verb: "We fold it.", line: "Creased and folded into the finished product, ready to use." },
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

/** a two-sided panel of the box: printed outside, plain board inside */
function Face({ className }: { className: string }) {
  return (
    <div className={`${s.face} ${className}`}>
      <span className={s.out} />
      <span className={s.in} />
    </div>
  );
}

function Fold() {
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
    ["Hello PA Printers, I'd like a quote for printed packaging.", "Item: ", "Quantity: ", "Size: "].join("\n"),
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
      <div className={s.bg} aria-hidden="true" />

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
          <span className={s.led} />
          <span className={s.label}>PA · Press 01</span>
          <span className={s.mouth} />
        </div>

        <div className={s.fit} style={{ "--k": k } as React.CSSProperties}>
          <div className={s.job}>
            {/* the sheet the net was printed on; its waste drops away when cut */}
            <div className={s.sheet}>
              <span className={s.crop} />
              <p className={s.slug}>PA Printers · Card box · 1-up · 350 gsm board · 4/0 CMYK</p>
              <span className={s.bar}>
                {["#00aeef", "#ec008c", "#ffe600", "#111", "#7fd6f7", "#f57fc5", "#fff27f", "#888"].map((c) => (
                  <i key={c} style={{ background: c }} />
                ))}
              </span>
              <span className={s.reg} />
              <span className={`${s.reg} ${s.regR}`} />
            </div>

            {/* the box net: base, four walls */}
            <div className={s.net}>
              <div className={s.base}>
                <Face className={s.baseFace} />
                <div className={`${s.wall} ${s.back}`}>
                  <Face className={s.wallFaceH} />
                </div>
                <div className={`${s.wall} ${s.front}`}>
                  <Face className={s.wallFaceH} />
                </div>
                <div className={`${s.wall} ${s.left}`}>
                  <Face className={s.wallFaceV} />
                </div>
                <div className={`${s.wall} ${s.right}`}>
                  <Face className={s.wallFaceV} />
                </div>
              </div>
            </div>
            <span className={s.shadow} />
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
    </section>
  );
}

export function HeroFold() {
  return (
    <HeroScroll solo under free>
      <Fold />
    </HeroScroll>
  );
}
