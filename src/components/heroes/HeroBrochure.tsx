"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { business, photos } from "@/data/site";
import h from "./heroes.module.css";
import s from "./HeroBrochure.module.css";

const panels = [
  { no: "01", title: "Print", text: "Cards, brochures, bill books and letterheads.", photo: photos.bookPrinting },
  { no: "02", title: "Gift", text: "Undated diaries 2027–2029, pens and keychains.", photo: photos.bookDiaries },
  { no: "03", title: "Grow", text: "One partner for every print your brand needs.", photo: photos.bookStationery },
];

/** 21 · Tri-fold brochure — a real brochure unfolds in 3D to reveal Print · Gift · Grow. */
export function HeroBrochure({ id = "top" }: { id?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setOpen(true), 700);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <section className={`${h.hero} ${s.hero}`} id={id} aria-labelledby={`${id}-title`}>
      <div className={`container ${s.inner}`}>
        <div className={`${s.copy} ${h.reveal}`}>
          <p className={h.eyebrow}>Unfold what we do</p>
          <h1 id={`${id}-title`} className={`${h.title} ${s.title}`}>
            Print. Gift. <span className={h.red}>Grow.</span>
          </h1>
          <p className={s.lead}>Everything {business.name} makes, folded into one brochure. {business.promise}</p>
          <div className={h.actions}>
            <a href="#order" className="btn btn-primary">
              Start an Order <ArrowRight size={18} aria-hidden="true" />
            </a>
            <button type="button" className="btn btn-outline" onClick={() => setOpen((o) => !o)} aria-pressed={open}>
              <RotateCcw size={16} aria-hidden="true" /> {open ? "Fold it" : "Unfold it"}
            </button>
          </div>
        </div>

        <div className={s.stage} data-open={open}>
          <div className={s.brochure}>
            {/* left flap */}
            <div className={`${s.panel} ${s.left}`}>
              <div className={`${s.face} ${s.inside}`}>
                <Panel p={panels[0]} />
              </div>
              <div className={`${s.face} ${s.outside} ${s.backCover}`} aria-hidden="true">
                <span>{business.phoneDisplay}</span>
                <span>{business.hoursShort}</span>
              </div>
            </div>
            {/* middle */}
            <div className={`${s.panel} ${s.middle}`}>
              <div className={`${s.face} ${s.inside}`}>
                <Panel p={panels[1]} />
              </div>
            </div>
            {/* right flap = front cover when folded */}
            <div className={`${s.panel} ${s.right}`}>
              <div className={`${s.face} ${s.inside}`}>
                <Panel p={panels[2]} />
              </div>
              <div className={`${s.face} ${s.outside} ${s.cover}`} aria-hidden="true">
                <span className={s.coverLogo}>
                  <Logo decorative />
                </span>
                <span className={s.coverTitle}>Your ideas, perfectly printed.</span>
                <span className={s.coverBand} />
              </div>
            </div>
          </div>
          <span className={s.shadow} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

function Panel({ p }: { p: (typeof panels)[number] }) {
  return (
    <div className={s.pInner}>
      <span className={s.pPhoto}>
        <Image src={p.photo.src} alt={p.photo.alt} fill sizes="200px" />
      </span>
      <span className={s.pNo}>{p.no}</span>
      <span className={s.pTitle}>{p.title}</span>
      <span className={s.pText}>{p.text}</span>
    </div>
  );
}
