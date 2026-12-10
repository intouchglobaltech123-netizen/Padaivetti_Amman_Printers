import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { business, workItems } from "@/data/site";
import h from "./heroes.module.css";
import s from "./HeroDesk.module.css";

/** 06 · Desk of real work — taped photo prints around a pinned note. */
export function HeroDesk({ id = "top" }: { id?: string }) {
  const picks = ["radiant", "viji", "union-bank", "dhanalakshmi"]
    .map((key) => workItems.find((w) => w.id === key))
    .filter((w): w is (typeof workItems)[number] => Boolean(w));

  return (
    <section className={`${h.hero} ${s.hero}`} id={id} aria-labelledby={`${id}-title`}>
      {picks.map((w, i) => (
        <figure key={w.id} className={s.print} data-spot={i} style={{ animationDelay: `${i * 0.12}s` }}>
          <span className={s.tape} aria-hidden="true" />
          <span className={s.photo}>
            <Image src={w.photo.src} alt={w.photo.alt} fill sizes="260px" />
          </span>
          <figcaption>{w.title.split(" ").slice(0, 2).join(" ")}</figcaption>
        </figure>
      ))}

      <div className={s.note}>
        <span className={s.pin} aria-hidden="true" />
        <p className={h.eyebrow}>
          Est. {business.established} · {business.address.city}
        </p>
        <h1 id={`${id}-title`} className={`${h.title} ${s.title}`}>
          Printed with care, <span className={h.red}>for you.</span>
        </h1>
        <p className={s.lead}>
          {business.promise} {business.hoursShort}.
        </p>
        <div className={h.actions}>
          <a href="#order" className="btn btn-primary">
            Start an Order <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href="#work" className="btn btn-outline">
            Our Work
          </a>
        </div>
      </div>
    </section>
  );
}
