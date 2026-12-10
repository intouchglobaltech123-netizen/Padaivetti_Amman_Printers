import { ArrowRight, Phone } from "lucide-react";
import { business, serviceShortNames } from "@/data/site";
import { HeroFilm } from "./HeroFilm";
import h from "./heroes.module.css";
import s from "./HeroMarquee.module.css";

/** 04 · Moving type — giant service names glide past a frosted centre card. */
export function HeroMarquee({ id = "top" }: { id?: string }) {
  const rows = [serviceShortNames.slice(0, 4), serviceShortNames.slice(4, 7), serviceShortNames.slice(7)];
  return (
    <section className={`${h.hero} ${s.hero}`} id={id} aria-labelledby={`${id}-title`}>
      <div className={s.rows} aria-hidden="true">
        {rows.map((words, r) => (
          <div key={r} className={s.row} data-row={r}>
            {/* two copies so the loop is seamless */}
            {[0, 1].map((copy) => (
              <span key={copy} className={s.track}>
                {words.map((w) => (
                  <span key={w}>
                    {w}
                    <i>✦</i>
                  </span>
                ))}
                {words.map((w) => (
                  <span key={`${w}-b`}>
                    {w}
                    <i>✦</i>
                  </span>
                ))}
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className={`${s.card} ${h.reveal}`}>
        <p className={h.eyebrow}>
          {business.name} · Est. {business.established}
        </p>
        <h1 id={`${id}-title`} className={`${h.title} ${s.title}`}>
          {business.tagline}
        </h1>
        <div className={s.film}>
          <HeroFilm film="cards" className={h.cover} />
        </div>
        <div className={`${h.actions} ${s.actions}`}>
          <a href="#order" className="btn btn-primary">
            Start an Order <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href={`tel:${business.phoneE164}`} className="btn btn-outline">
            <Phone size={16} aria-hidden="true" /> Call Us
          </a>
        </div>
      </div>
    </section>
  );
}
