import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { business, photos, workItems, type HeroFilmId } from "@/data/site";
import { HeroFilm } from "./HeroFilm";
import h from "./heroes.module.css";
import s from "./HeroMosaic.module.css";

/** 14 · Mosaic wall — films and real jobs fill the screen behind a navy card. */
export function HeroMosaic({ id = "top" }: { id?: string }) {
  type Tile = { kind: "film"; film: HeroFilmId } | { kind: "img"; src: string };
  const tiles: Tile[] = [
    { kind: "film", film: "press" },
    { kind: "img", src: workItems[1].photo.src },
    { kind: "img", src: workItems[0].photo.src },
    { kind: "film", film: "gift" },
    { kind: "img", src: workItems[2].photo.src },
    { kind: "img", src: photos.bookStationery.src },
    { kind: "img", src: workItems[4].photo.src },
    { kind: "film", film: "cards" },
    { kind: "img", src: workItems[3].photo.src },
    { kind: "img", src: workItems[5].photo.src },
  ];

  return (
    <section className={`${h.hero} ${s.hero}`} id={id} aria-labelledby={`${id}-title`}>
      <div className={s.wall} aria-hidden="true">
        {tiles.map((t, i) => (
          <span key={i} className={s.tile} style={{ "--i": i } as React.CSSProperties}>
            {t.kind === "film" ? (
              <HeroFilm film={t.film} className={h.cover} />
            ) : (
              <Image src={t.src} alt="" fill sizes="(max-width: 760px) 50vw, 20vw" />
            )}
          </span>
        ))}
      </div>
      <span className={s.vignette} aria-hidden="true" />

      <div className={`${s.card} ${h.reveal}`}>
        <p className={`${h.eyebrow} ${s.eyebrow}`}>
          {business.name} · Est. {business.established}
        </p>
        <h1 id={`${id}-title`} className={`${h.title} ${s.title}`}>
          One press. <span>Every print your brand needs.</span>
        </h1>
        <p className={s.lead}>Cards, diaries, gifts, bill books and festival prints, all in {business.address.city}.</p>
        <div className={`${h.actions} ${s.actions}`}>
          <a href="#order" className="btn btn-primary">
            Start an Order <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href="#work" className={`btn ${s.light}`}>
            See Work
          </a>
        </div>
      </div>
    </section>
  );
}
