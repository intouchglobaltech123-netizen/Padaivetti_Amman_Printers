"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { HeroScroll, useHeroScroll } from "@/components/sections/HeroScroll";
import { business, whatsappWith } from "@/data/site";
import { GrandBackdrop } from "./GrandBackdrop";
import s from "./HeroCardStudio.module.css";

/**
 * 00 · Card studio — the visitor designs their own visiting card in the hero.
 *   01 Design: type a name and business; the 3D card updates live
 *   02 Finish: matte, gloss or gold foil; the light plays across the card
 *   03 Print:  the card flips to its back and fans into a printed stack,
 *              with a WhatsApp order that carries their details
 * One step per scroll; the card also tilts with the pointer.
 */

const FINISHES = [
  { id: "matte", label: "Matte" },
  { id: "gloss", label: "Gloss" },
  { id: "foil", label: "Gold foil" },
] as const;
type Finish = (typeof FINISHES)[number]["id"];

const steps = [
  {
    no: "01",
    label: "Design",
    kicker: "Est. 2025 · Your ideas, perfectly printed",
    title: ["Your name,", "beautifully", "printed."],
    accent: 1,
    lead: "Type your name below and watch your visiting card come to life.",
  },
  {
    no: "02",
    label: "Finish",
    kicker: "Choose how it feels in the hand",
    title: ["Matte, gloss", "or real", "gold foil."],
    accent: 2,
    lead: "Pick a finish and move your pointer to see the light catch it.",
  },
  {
    no: "03",
    label: "Print",
    kicker: "Offset & digital printing in Erode",
    title: ["Printed,", "stacked,", "ready to hand out."],
    accent: 2,
    lead: "Send your card to us on WhatsApp — we print it fast, with care.",
  },
];

const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("") || "PA";

function Card({ name, company, finish, back = false }: { name: string; company: string; finish: Finish; back?: boolean }) {
  return (
    <div className={s.card} data-finish={finish}>
      {/* front */}
      <div className={`${s.face} ${s.front}`}>
        <svg className={s.waves} viewBox="0 0 420 240" preserveAspectRatio="none" aria-hidden="true">
          <path d="M260 0 C 300 70, 290 150, 420 210 L420 0 Z" fill="#12306f" />
          <path d="M300 0 C 330 70, 330 150, 420 185 L420 0 Z" fill="#1596b5" />
          <path d="M330 0 C 352 60, 360 130, 420 150 L420 0 Z" className={s.goldFill} />
          <path d="M362 0 C 378 50, 388 100, 420 115 L420 0 Z" fill="#d10d25" />
        </svg>
        <span className={s.mono}>{initials(name)}</span>
        <span className={s.name}>{name || "Your Name"}</span>
        <span className={s.company}>{company || "Your Business"}</span>
        <span className={s.rule} />
        <span className={s.line}>+91 ··· ··· ····</span>
        <span className={s.line}>Erode, Tamil Nadu</span>
        <span className={s.shine} />
      </div>
      {/* back */}
      {!back ? null : (
        <div className={`${s.face} ${s.back}`}>
          <span className={s.backMono}>{initials(name)}</span>
          <span className={s.backName}>{company || "Your Business"}</span>
          <span className={s.backTag}>Printed by {business.name}</span>
          <span className={s.shine} />
        </div>
      )}
    </div>
  );
}

function Studio({ id }: { id: string }) {
  const { active, stage, goToStage } = useHeroScroll();
  const current = active ? stage : 0;
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [finish, setFinish] = useState<Finish>("matte");
  const [touched, setTouched] = useState(false);
  const scene = useRef<HTMLDivElement>(null);

  // on the finish step, show off gold foil unless the visitor chose one
  useEffect(() => {
    if (!touched) setFinish(current >= 1 ? "foil" : "matte");
  }, [current, touched]);

  // pointer tilt + light position
  useEffect(() => {
    const el = scene.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const host = el.closest("section") ?? el;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      const y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", x.toFixed(3));
        el.style.setProperty("--my", y.toFixed(3));
      });
    };
    const onLeave = () => {
      el.style.setProperty("--mx", "0");
      el.style.setProperty("--my", "0");
    };
    host.addEventListener("pointermove", onMove as EventListener);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", onMove as EventListener);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const finishLabel = FINISHES.find((f) => f.id === finish)?.label ?? "Matte";
  const order = whatsappWith(
    [
      "Hello PA Printers, I would like to order visiting cards.",
      `Name: ${name || "-"}`,
      `Business: ${company || "-"}`,
      `Finish: ${finishLabel}`,
      "Quantity: ",
    ].join("\n"),
  );

  return (
    <section className={s.hero} id={id} aria-labelledby={`${id}-title`} data-step={current} data-header-dark>
      <GrandBackdrop />

      <div className={`container ${s.inner}`}>
        <div className={s.copy}>
          <h1 id={`${id}-title`} className="sr-only">
            {business.name} — visiting cards and offset &amp; digital printing in Erode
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

          {/* the design panel */}
          <div className={s.panel}>
            <div className={s.fields}>
              <label className={s.field}>
                <span>Your name</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Hirishraj B"
                  maxLength={26}
                  autoComplete="name"
                />
              </label>
              <label className={s.field}>
                <span>Business</span>
                <input
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Sri Lakshmi Stores"
                  maxLength={30}
                  autoComplete="organization"
                />
              </label>
            </div>
            <div className={s.finishes} role="radiogroup" aria-label="Card finish">
              {FINISHES.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="radio"
                  aria-checked={finish === f.id}
                  className={s.chip}
                  data-f={f.id}
                  onClick={() => {
                    setFinish(f.id);
                    setTouched(true);
                  }}
                >
                  <i />
                  {f.label}
                </button>
              ))}
            </div>
            <div className={s.actions}>
              <a href={order} className={`btn ${s.order}`} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> Order these cards
              </a>
              <a href="#work" className={`btn ${s.ghost}`}>
                Our Work <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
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

        {/* the card */}
        <div className={s.stage} ref={scene} aria-hidden="true">
          <div className={s.tilt}>
            <div className={s.stack}>
              {[3, 2, 1].map((n) => (
                <div key={n} className={s.copyCard} style={{ "--n": n } as React.CSSProperties}>
                  <Card name={name} company={company} finish={finish} />
                </div>
              ))}
              <div className={s.hero3d}>
                <Card name={name} company={company} finish={finish} back />
              </div>
            </div>
          </div>
          <span className={s.floor} />
          <span className={s.badge}>
            <b>{finishLabel}</b>
            <small>{current === 2 ? "Ready to print" : "Live preview"}</small>
          </span>
        </div>
      </div>
    </section>
  );
}

export function HeroCardStudio({ id = "top" }: { id?: string }) {
  return (
    <HeroScroll solo>
      <Studio id={id} />
    </HeroScroll>
  );
}
