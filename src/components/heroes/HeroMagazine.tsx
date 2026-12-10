import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { business, photos } from "@/data/site";
import h from "./heroes.module.css";
import s from "./HeroMagazine.module.css";

/** 02 · Magazine cover — masthead, giant PRINT., two columns and a cover photo. */
export function HeroMagazine({ id = "top" }: { id?: string }) {
  return (
    <section className={`${h.hero} ${s.hero}`} id={id} aria-labelledby={`${id}-title`}>
      <div className={s.copy}>
        <p className={s.mast}>
          <span>{business.name}</span>
          <span>Issue 01 · Est. {business.established}</span>
          <span>{business.address.city}</span>
        </p>
        <h1 id={`${id}-title`} className={s.huge}>
          PRINT<span className={h.red}>.</span>
        </h1>
        <div className={s.cols}>
          <p>
            <b>{business.tagline}</b>
            Visiting cards, brochures, bill books and letterheads with precise colour and sharp finishing.
          </p>
          <p>
            <b>Diaries 2027–2029</b>
            Undated, custom-branded diaries for corporates, with pens and keychains.
          </p>
        </div>
        <div className={`${h.actions} ${s.actions}`}>
          <a href="#order" className="btn btn-primary">
            Start an Order <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href="#work" className="btn btn-outline">
            See Our Work
          </a>
        </div>
      </div>
      <div className={s.cover}>
        <Image src={photos.bookDiaries.src} alt={photos.bookDiaries.alt} fill sizes="(max-width: 760px) 100vw, 45vw" loading="eager" />
        <span className={s.sticker}>Fast &amp; friendly!</span>
        <span className={s.caption}>Cover: branded gift set</span>
      </div>
    </section>
  );
}
