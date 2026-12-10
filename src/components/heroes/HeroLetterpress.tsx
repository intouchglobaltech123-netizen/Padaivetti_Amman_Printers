import { ArrowRight } from "lucide-react";
import { business } from "@/data/site";
import h from "./heroes.module.css";
import s from "./HeroLetterpress.module.css";

/** Set in reverse, as real type is, so it prints PRINT. the right way round */
const letters = [".", "T", "N", "I", "R", "P"];

/**
 * 16 · Letterpress — metal type blocks drop into the chase, press onto paper
 * and lift away, leaving the inked word behind. Loops every 8 seconds.
 */
export function HeroLetterpress({ id = "top" }: { id?: string }) {
  return (
    <section className={`${h.hero} ${s.hero}`} id={id} aria-labelledby={`${id}-title`}>
      <div className={`container ${s.inner}`}>
        <div className={`${s.copy} ${h.reveal}`}>
          <p className={h.eyebrow}>The craft behind every job</p>
          <h1 id={`${id}-title`} className={`${h.title} ${s.title}`}>
            Pressed with care. <span className={h.red}>Printed to impress.</span>
          </h1>
          <p className={s.lead}>
            {business.promise} Offset, digital and finishing, under one roof in {business.address.city}.
          </p>
          <div className={h.actions}>
            <a href="#order" className="btn btn-primary">
              Start an Order <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#how-it-works" className="btn btn-outline">
              How We Print
            </a>
          </div>
        </div>

        <div className={s.stage} aria-hidden="true">
          <div className={s.paper}>
            <span className={s.ink}>
              PRINT<span>.</span>
            </span>
            <span className={s.paperNote}>
              {business.name} · Est. {business.established}
            </span>
          </div>
          <div className={s.chase}>
            {letters.map((l, i) => (
              <span
                key={l}
                className={l === "." ? `${s.block} ${s.dot}` : s.block}
                style={{ "--i": letters.length - 1 - i } as React.CSSProperties}
              >
                <span>{l}</span>
              </span>
            ))}
          </div>
          <span className={s.handle} />
        </div>
      </div>
    </section>
  );
}
