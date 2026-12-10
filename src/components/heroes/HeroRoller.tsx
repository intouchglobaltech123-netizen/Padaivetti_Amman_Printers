"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { business, workItems } from "@/data/site";
import h from "./heroes.module.css";
import s from "./HeroRoller.module.css";

type Sheet = { kind: "poster" | "card" | "notice" };
const sheets: Sheet[] = [{ kind: "poster" }, { kind: "card" }, { kind: "notice" }];

/**
 * 17 · Off the roller — sheets feed out from under a press roller, each
 * printing as it appears: a poster, a visiting card, a festival notice.
 */
export function HeroRoller({ id = "top" }: { id?: string }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % sheets.length), 5200);
    return () => window.clearInterval(t);
  }, []);

  const sheet = sheets[i];
  const photo = workItems[0].photo;

  return (
    <section className={`${h.hero} ${s.hero}`} id={id} aria-labelledby={`${id}-title`}>
      <div className={`container ${s.inner}`}>
        <div className={`${s.copy} ${h.reveal}`}>
          <p className={`${h.eyebrow} ${s.eyebrow}`}>Fresh off the roller</p>
          <h1 id={`${id}-title`} className={`${h.title} ${s.title}`}>
            Watch your idea <span>come off the press.</span>
          </h1>
          <p className={s.lead}>Posters, cards, notices and more. {business.promise}</p>
          <div className={h.actions}>
            <a href="#order" className="btn btn-primary">
              Start an Order <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#services" className={`btn ${s.light}`}>
              What We Print
            </a>
          </div>
        </div>

        <div className={s.machine} aria-hidden="true">
          <div className={s.roller}>
            <span className={s.rails}>
              <i />
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className={s.feed}>
            <div key={i} className={s.sheet} data-kind={sheet.kind}>
              {sheet.kind === "poster" && (
                <div className={s.poster}>
                  <span className={s.pTag}>{business.name}</span>
                  <span className={s.pTitle}>
                    Your ideas,
                    <br />
                    <b>perfectly printed.</b>
                  </span>
                  <span className={s.pPhoto}>
                    <Image src={photo.src} alt="" fill sizes="300px" />
                  </span>
                  <span className={s.pFoot}>{business.phoneDisplay}</span>
                </div>
              )}
              {sheet.kind === "card" && (
                <div className={s.cards}>
                  {[0, 1, 2, 3].map((c) => (
                    <span key={c} className={s.vcard}>
                      <b>{business.name}</b>
                      <small>Offset &amp; Digital Printing</small>
                      <em>{business.phoneDisplay}</em>
                    </span>
                  ))}
                </div>
              )}
              {sheet.kind === "notice" && (
                <div className={s.notice}>
                  <span className={s.nTop}>✦ Temple Festival ✦</span>
                  <span className={s.nTitle}>Thiruvizha 2027</span>
                  <span className={s.nLines}>
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className={s.nFoot}>Printed by {business.name}</span>
                </div>
              )}
            </div>
          </div>
          <span className={s.tray} />
        </div>
      </div>
    </section>
  );
}
