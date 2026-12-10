import { ArrowRight } from "lucide-react";
import { business } from "@/data/site";
import { HeroFilm } from "./HeroFilm";
import h from "./heroes.module.css";
import s from "./HeroFoil.module.css";

/** 08 · Dark gold foil — moody film, shimmering foil headline, proof corner marks. */
export function HeroFoil({ id = "top" }: { id?: string }) {
  return (
    <section className={`${h.hero} ${s.hero}`} id={id} aria-labelledby={`${id}-title`}>
      <HeroFilm film="cards" className={`${h.cover} ${s.film}`} />
      <span className={s.shade} aria-hidden="true" />
      {["tl", "tr", "bl", "br"].map((c) => (
        <span key={c} className={s.corner} data-c={c} aria-hidden="true" />
      ))}

      <div className={`container ${s.copy} ${h.reveal}`}>
        <p className={`${h.eyebrow} ${s.eyebrow}`}>
          {business.name} · Est. {business.established}
        </p>
        <h1 id={`${id}-title`} className={s.foil}>
          Your ideas,
          <br />
          perfectly printed.
        </h1>
        <p className={s.lead}>Foil, emboss, edge colour and premium stocks, in {business.address.city}.</p>
        <div className={`${h.actions} ${s.actions}`}>
          <a href="#order" className="btn btn-primary">
            Start an Order <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href="#work" className={`btn ${s.gold}`}>
            See Our Work
          </a>
        </div>
      </div>

      <span className={s.cmyk} aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
    </section>
  );
}
