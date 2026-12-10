import { ArrowRight } from "lucide-react";
import { business } from "@/data/site";
import { EnquireLink } from "@/components/sections/EnquireLink";
import { HeroFilm } from "./HeroFilm";
import h from "./heroes.module.css";
import s from "./HeroOrbit.module.css";

/** 05 · Product orbit — the gift-box film in a circle with services orbiting it. */
export function HeroOrbit({ id = "top" }: { id?: string }) {
  const orbit = ["Visiting Cards", "Undated Diaries", "Brochures", "Bill Books", "Stickers", "Letterheads"] as const;
  return (
    <section className={`${h.hero} ${s.hero}`} id={id} aria-labelledby={`${id}-title`}>
      <div className={`container ${s.inner}`}>
        <div className={`${s.copy} ${h.reveal}`}>
          <p className={h.eyebrow}>Corporate gifts · Diaries</p>
          <h1 id={`${id}-title`} className={`${h.title} ${s.title}`}>
            Everything your brand prints, <span className={h.red}>in one place.</span>
          </h1>
          <p className={s.lead}>Diaries valid 2027–2029, pens, keychains, cards and more.</p>
          <div className={h.actions}>
            <a href="#order" className="btn btn-primary">
              Start an Order <ArrowRight size={18} aria-hidden="true" />
            </a>
            <EnquireLink service="Undated Diaries (2027–2029)" className="btn btn-outline">
              See the Diaries
            </EnquireLink>
          </div>
        </div>

        <div className={s.stage}>
          <ul className={s.ring} aria-label="What we print">
            {orbit.map((name, i) => (
              <li key={name} style={{ "--a": `${(360 / orbit.length) * i}deg` } as React.CSSProperties}>
                <span>{name}</span>
              </li>
            ))}
          </ul>
          <div className={s.circle}>
            <HeroFilm film="gift" className={h.cover} />
          </div>
          <span className={s.sticker} aria-hidden="true">
            Est.
            <br />
            {business.established}
          </span>
        </div>
      </div>
    </section>
  );
}
