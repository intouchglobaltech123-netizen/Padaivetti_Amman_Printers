import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { business, services, workItems } from "@/data/site";
import h from "./heroes.module.css";
import s from "./HeroDiagonal.module.css";

/** 03 · Diagonal collage — navy copy, slanted collage of real jobs, brand stripe. */
export function HeroDiagonal({ id = "top" }: { id?: string }) {
  const picks = ["viji", "radiant", "dhanalakshmi", "card-box"]
    .map((key) => workItems.find((w) => w.id === key))
    .filter((w): w is (typeof workItems)[number] => Boolean(w));

  return (
    <section className={`${h.hero} ${s.hero}`} id={id} aria-labelledby={`${id}-title`}>
      <div className={s.collage}>
        {picks.map((w) => (
          <div key={w.id} className={s.cell}>
            <Image src={w.photo.src} alt={w.photo.alt} fill sizes="(max-width: 760px) 50vw, 25vw" />
          </div>
        ))}
      </div>
      <span className={s.stripe} aria-hidden="true" />

      <div className={s.copy}>
        <p className={`${h.eyebrow} ${s.eyebrow}`}>Offset · Digital · {business.address.city}</p>
        <h1 id={`${id}-title`} className={`${h.title} ${s.title}`}>
          Printing that speaks <em>for your brand.</em>
        </h1>
        <p className={s.lead}>{business.promise} From visiting cards to branded diaries.</p>
        <div className={h.actions}>
          <a href="#order" className="btn btn-primary">
            Start an Order <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href="#work" className={`btn ${s.light}`}>
            Explore Work
          </a>
        </div>
        <dl className={s.stats}>
          <div>
            <dt>Established</dt>
            <dd>{business.established}</dd>
          </div>
          <div>
            <dt>Services</dt>
            <dd>{services.length}+</dd>
          </div>
          <div>
            <dt>Languages</dt>
            <dd>3</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
