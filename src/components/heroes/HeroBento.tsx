import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { business, services, workItems } from "@/data/site";
import { HeroFilm } from "./HeroFilm";
import h from "./heroes.module.css";
import s from "./HeroBento.module.css";

/** 01 · Bento grid — headline, film, stats and real work as tidy tiles. */
export function HeroBento({ id = "top" }: { id?: string }) {
  const work = workItems[0];
  return (
    <section className={`${h.hero} ${s.hero}`} id={id} aria-labelledby={`${id}-title`}>
      <div className={`container ${s.grid}`}>
        <div className={`${s.tile} ${s.head} ${h.reveal}`}>
          <div>
            <p className={h.eyebrow}>Est. {business.established} · Erode</p>
            <h1 id={`${id}-title`} className={`${h.title} ${s.title}`}>
              Print that makes your brand <span className={h.red}>stand out.</span>
            </h1>
            <p className={s.lead}>Offset &amp; digital printing, diaries and corporate gifts. {business.promise}</p>
          </div>
          <div className={h.actions}>
            <a href="#order" className="btn btn-primary">
              Start an Order <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#work" className="btn btn-outline">
              Our Work
            </a>
          </div>
        </div>

        <div className={`${s.tile} ${s.film} ${h.reveal}`} style={{ animationDelay: "0.1s" }}>
          <HeroFilm film="press" className={h.cover} />
          <span className={s.tag}>
            <i aria-hidden="true" /> Now printing in Erode
          </span>
        </div>

        <div className={`${s.tile} ${s.stat} ${h.reveal}`} style={{ animationDelay: "0.2s" }}>
          <span className={s.statLabel}>Printing services</span>
          <span className={s.statValue}>{services.length}+</span>
          <span>
            <span className={s.statLabel}>{business.hoursShort}</span>
            <span className={s.swatches} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </span>
        </div>

        <a href="#work" className={`${s.tile} ${s.work} ${h.reveal}`} style={{ animationDelay: "0.3s" }}>
          <Image src={work.photo.src} alt={work.photo.alt} fill sizes="(max-width: 760px) 50vw, 320px" />
          <span className={s.workLabel}>{work.title}</span>
        </a>
      </div>
    </section>
  );
}
