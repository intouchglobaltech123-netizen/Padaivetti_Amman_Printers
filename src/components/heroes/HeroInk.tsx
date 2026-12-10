import { ArrowRight } from "lucide-react";
import { business } from "@/data/site";
import h from "./heroes.module.css";
import s from "./HeroInk.module.css";

/**
 * 18 · CMYK ink — cyan, magenta, yellow and key blobs drift, merge and
 * overprint like wet ink, behind a big centred headline.
 */
export function HeroInk({ id = "top" }: { id?: string }) {
  return (
    <section className={`${h.hero} ${s.hero}`} id={id} aria-labelledby={`${id}-title`}>
      <svg className={s.defs} aria-hidden="true" focusable="false">
        <filter id={`${id}-goo`}>
          <feGaussianBlur in="SourceGraphic" stdDeviation="18" result="blur" />
          <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11" />
        </filter>
      </svg>

      <div className={s.inks} aria-hidden="true">
        {(["c", "m", "y", "k"] as const).map((c) => (
          <div key={c} className={s.layer} data-ink={c} style={{ filter: `url(#${id}-goo)` }}>
            <span />
            <span />
            <span />
          </div>
        ))}
      </div>

      <div className={`container ${s.copy} ${h.reveal}`}>
        <p className={`${h.eyebrow} ${s.eyebrow}`}>
          C · M · Y · K — {business.name}
        </p>
        <h1 id={`${id}-title`} className={s.title}>
          Colour that
          <br />
          <span>stays true.</span>
        </h1>
        <p className={s.lead}>Precise colour, high-resolution output and consistent quality on every job.</p>
        <div className={`${h.actions} ${s.actions}`}>
          <a href="#order" className="btn btn-primary">
            Start an Order <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href="#work" className="btn btn-outline">
            See the Colours
          </a>
        </div>
      </div>
    </section>
  );
}
