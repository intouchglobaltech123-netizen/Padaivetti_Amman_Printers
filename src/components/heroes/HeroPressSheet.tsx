"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { HeroScroll, useHeroScroll } from "@/components/sections/HeroScroll";
import { business, whatsappWith } from "@/data/site";
import { GrandBackdrop } from "./GrandBackdrop";
import s from "./HeroPressSheet.module.css";

/**
 * 00 · Press sheet — the hero is a real gang-run press sheet on the press bed.
 *   01 Press: an ink roller sweeps across and prints cards, a letterhead, an
 *             envelope, an invitation, stickers, a diary cover and a brochure
 *             together, with crop marks, registration targets and a colour bar
 *   02 Check: a printer's loupe passes over the sheet showing the halftone dots
 *   03 Cut:   cut lines flash, the trim falls away and the finished pieces lift
 *             off the sheet, ready to deliver
 * One step per scroll. Product chips highlight their piece on the sheet.
 */

type Kind = "card" | "cardBack" | "letterhead" | "envelope" | "invite" | "stickers" | "diary" | "brochure";

/** imposition on a 100 × 70 sheet (x, y, w, h) and where each piece rests once cut (dx, dy, rotation, lift) */
const PIECES: {
  id: string;
  kind: Kind;
  group: string;
  x: number;
  y: number;
  w: number;
  h: number;
  dx: number;
  dy: number;
  dr: number;
  z: number;
}[] = [
  { id: "c1", kind: "card", group: "cards", x: 5, y: 5, w: 17.5, h: 10, dx: 2, dy: 4, dr: -9, z: 26 },
  { id: "c2", kind: "cardBack", group: "cards", x: 24.5, y: 5, w: 17.5, h: 10, dx: 3, dy: 5, dr: -6, z: 32 },
  { id: "c3", kind: "card", group: "cards", x: 5, y: 17, w: 17.5, h: 10, dx: 4, dy: 6, dr: -3, z: 38 },
  { id: "c4", kind: "cardBack", group: "cards", x: 24.5, y: 17, w: 17.5, h: 10, dx: 20, dy: 2, dr: 8, z: 44 },
  { id: "env", kind: "envelope", group: "envelopes", x: 5, y: 31, w: 37, h: 18.5, dx: 0, dy: 24, dr: -4, z: 20 },
  { id: "inv", kind: "invite", group: "invitations", x: 5, y: 52, w: 17, h: 14, dx: 4, dy: 50, dr: 7, z: 36 },
  { id: "stk", kind: "stickers", group: "stickers", x: 24.5, y: 52, w: 17.5, h: 14, dx: 26, dy: 52, dr: -8, z: 30 },
  { id: "lh", kind: "letterhead", group: "letterheads", x: 46, y: 5, w: 21, h: 29.7, dx: 44, dy: 6, dr: -4, z: 22 },
  { id: "dia", kind: "diary", group: "diaries", x: 71, y: 5, w: 21, h: 29, dx: 75, dy: 2, dr: 6, z: 40 },
  { id: "bro", kind: "brochure", group: "brochures", x: 46, y: 38, w: 46, h: 22, dx: 52, dy: 42, dr: 3, z: 28 },
];

const CHIPS = [
  { group: "cards", label: "Visiting cards" },
  { group: "letterheads", label: "Letterheads" },
  { group: "envelopes", label: "Envelopes" },
  { group: "invitations", label: "Invitations" },
  { group: "diaries", label: "Diaries" },
  { group: "brochures", label: "Brochures" },
  { group: "stickers", label: "Stickers" },
];

const steps = [
  {
    no: "01",
    label: "Press",
    kicker: "Offset & digital printing · Erode · Est. 2025",
    title: ["Fresh off", "our press,", "sheet by sheet."],
    accent: 1,
    lead: "Cards, letterheads, envelopes, invitations, diaries and brochures, printed sharp on every sheet.",
  },
  {
    no: "02",
    label: "Check",
    kicker: "Every sheet inspected",
    title: ["Sharp dots,", "true colour,", "perfect register."],
    accent: 1,
    lead: "We check colour and alignment under the loupe before a single sheet is cut.",
  },
  {
    no: "03",
    label: "Cut",
    kicker: "Trimmed · packed · delivered",
    title: ["Trimmed clean,", "ready for", "your business."],
    accent: 2,
    lead: "Send us your design on WhatsApp. We print it, cut it and hand it over ready to use.",
  },
];

const Lines = ({ n, cls }: { n: number; cls: string }) => (
  <>
    {Array.from({ length: n }, (_, i) => (
      <i key={i} className={cls} style={{ "--k": i } as React.CSSProperties} />
    ))}
  </>
);

function Piece({ kind }: { kind: Kind }) {
  switch (kind) {
    case "card":
      return (
        <div className={`${s.art} ${s.card}`}>
          <span className={s.cardMono}>PA</span>
          <span className={s.cardName}>PA Printers</span>
          <span className={s.cardTag}>Offset &amp; Digital</span>
          <span className={s.cardStripe} />
        </div>
      );
    case "cardBack":
      return (
        <div className={`${s.art} ${s.cardBack}`}>
          <span className={s.cbName}>Hirishraj B</span>
          <span className={s.cbRole}>Proprietor</span>
          <Lines n={3} cls={s.cbLine} />
          <span className={s.cbBar} />
        </div>
      );
    case "letterhead":
      return (
        <div className={`${s.art} ${s.letterhead}`}>
          <span className={s.lhHead}>
            <b>PA</b>
            <span>PA Printers</span>
          </span>
          <span className={s.lhRule} />
          <Lines n={11} cls={s.lhLine} />
          <span className={s.lhFoot} />
        </div>
      );
    case "envelope":
      return (
        <div className={`${s.art} ${s.envelope}`}>
          <span className={s.envFlap} />
          <span className={s.envLogo}>
            <b>PA</b> PA Printers
          </span>
          <span className={s.envStamp} />
          <span className={s.envTo}>
            <Lines n={3} cls={s.envLine} />
          </span>
        </div>
      );
    case "invite":
      return (
        <div className={`${s.art} ${s.invite}`}>
          <span className={s.invFrame} />
          <span className={s.invOrn}>✦</span>
          <span className={s.invTitle}>Wedding</span>
          <span className={s.invSub}>Invitation</span>
        </div>
      );
    case "stickers":
      return (
        <div className={`${s.art} ${s.stickers}`}>
          {["#d10d25", "#1596b5", "#d6b45c", "#0b2a63"].map((c) => (
            <span key={c} style={{ background: c }}>
              PA
            </span>
          ))}
        </div>
      );
    case "diary":
      return (
        <div className={`${s.art} ${s.diary}`}>
          <span className={s.diaSpine} />
          <span className={s.diaEmboss}>PA</span>
          <span className={s.diaYear}>2027</span>
          <span className={s.diaBand} />
        </div>
      );
    case "brochure":
      return (
        <div className={`${s.art} ${s.brochure}`}>
          <span className={s.bPanel}>
            <span className={s.bPhotoA} />
            <Lines n={4} cls={s.bLine} />
          </span>
          <span className={s.bPanel}>
            <span className={s.bHead}>Our Services</span>
            <Lines n={6} cls={s.bLine} />
          </span>
          <span className={s.bPanel}>
            <span className={s.bPhotoB} />
            <Lines n={3} cls={s.bLine} />
          </span>
        </div>
      );
  }
}

const RegMark = ({ cls }: { cls: string }) => (
  <svg className={`${s.reg} ${cls}`} viewBox="0 0 20 20" aria-hidden="true">
    <circle cx="10" cy="10" r="5.5" fill="none" stroke="currentColor" strokeWidth="1" />
    <path d="M10 0v20M0 10h20" stroke="currentColor" strokeWidth="1" />
  </svg>
);

function Press({ id }: { id: string }) {
  const { active, stage, goToStage } = useHeroScroll();
  const current = active ? stage : 0;
  const [hl, setHl] = useState<string | null>(null);
  const scene = useRef<HTMLDivElement>(null);

  // the loupe follows the pointer on the check step
  useEffect(() => {
    const el = scene.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--lx", `${x}px`);
        el.style.setProperty("--ly", `${y}px`);
        el.dataset.follow = "true";
      });
    };
    const onLeave = () => {
      delete el.dataset.follow;
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const quote = whatsappWith(
    ["Hello PA Printers, I would like a quote.", "Item: ", "Quantity: ", "Size / paper: "].join("\n"),
  );

  return (
    <section className={s.hero} id={id} aria-labelledby={`${id}-title`} data-step={current} data-header-dark>
      <GrandBackdrop />

      <div className={`container ${s.inner}`}>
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
                    <span key={line} className={s.lineWrap} style={{ "--j": j } as React.CSSProperties}>
                      <span className={j === st.accent ? s.accent : undefined}>{line}</span>
                    </span>
                  ))}
                </p>
                <p className={s.lead}>{st.lead}</p>
              </div>
            ))}
          </div>

          <ul className={s.chips} aria-label="What we print" onMouseLeave={() => setHl(null)}>
            {CHIPS.map((c) => (
              <li key={c.group}>
                <button
                  type="button"
                  aria-pressed={hl === c.group}
                  onMouseEnter={() => setHl(c.group)}
                  onFocus={() => setHl(c.group)}
                  onBlur={() => setHl(null)}
                  onClick={() => setHl((h) => (h === c.group ? null : c.group))}
                >
                  {c.label}
                </button>
              </li>
            ))}
          </ul>

          <div className={s.actions}>
            <a href={quote} className={`btn ${s.order}`} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} /> Get a quote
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

        <div className={s.stage} ref={scene} aria-hidden="true">
          <div className={s.bed}>
            <div className={s.sheet} data-hl={hl ?? undefined}>
              {/* the paper, its marks and the trim that falls away once cut */}
              <div className={s.trim}>
                <RegMark cls={s.regT} />
                <RegMark cls={s.regB} />
                <RegMark cls={s.regL} />
                <RegMark cls={s.regR} />
                <span className={s.colorBar}>
                  {["#00aeef", "#ec008c", "#ffe600", "#1a1a1a", "#7fd6f7", "#f57fc5", "#fff27f", "#8c8c8c", "#00aeef", "#ec008c", "#ffe600", "#1a1a1a"].map(
                    (c, i) => (
                      <i key={i} style={{ background: c }} />
                    ),
                  )}
                </span>
                <span className={s.slug}>PA PRINTERS · SHEET 01 · CMYK 4/0 · 300 GSM</span>
              </div>

              {PIECES.map((p, i) => (
                <div
                  key={p.id}
                  className={s.piece}
                  data-group={p.group}
                  data-on={hl === p.group}
                  style={
                    {
                      "--x": p.x,
                      "--y": p.y,
                      "--w": p.w,
                      "--h": p.h,
                      "--dx": p.dx,
                      "--dy": p.dy,
                      "--dr": `${p.dr}deg`,
                      "--z": `${p.z}px`,
                      "--n": i,
                    } as React.CSSProperties
                  }
                >
                  <Piece kind={p.kind} />
                </div>
              ))}

              {/* fresh paper the roller prints over */}
              <span className={s.blank} />
              <span className={s.roller} />
            </div>
          </div>

          <span className={s.loupe}>
            <span className={s.dots}>
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className={s.glass} />
          </span>
          <span className={`${s.note} ${s.noteA}`}>✓ Colour checked</span>
          <span className={`${s.note} ${s.noteB}`}>✓ Registration aligned</span>
          <span className={`${s.note} ${s.noteC}`}>Ready to deliver</span>
        </div>
      </div>
    </section>
  );
}

export function HeroPressSheet({ id = "top" }: { id?: string }) {
  return (
    <HeroScroll solo>
      <Press id={id} />
    </HeroScroll>
  );
}
