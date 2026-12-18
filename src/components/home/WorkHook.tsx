import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { workItems } from "@/data/site";
import styles from "./WorkHook.module.css";

const tilt = [-7, 5, -3, 6, -5];

/** Home page: a few finished jobs pinned up like polaroid prints, with a link to the full work page. */
export function WorkHook() {
  const picks = workItems.slice(0, 5);
  return (
    <section id="work" className={`section ${styles.work}`} aria-labelledby="work-title">
      <div className={`container ${styles.layout}`}>
        <Reveal className={styles.intro}>
          <p className={styles.eyebrow}>Selected work</p>
          <h2 id="work-title" className={styles.title}>
            Printed for brands <em>across Erode.</em>
          </h2>
          <p className={styles.lead}>
            Gift jars for a bank, foil calendars for a jeweller, cards for a clinic. A few jobs fresh off our press.
          </p>
          <p className={styles.count}>
            <strong>{workItems.length}</strong> featured projects
          </p>
          <Link href="/work" className="hook-btn is-light">
            See all our work
            <span className="hook-ico">
              <ArrowRight size={18} aria-hidden="true" />
            </span>
          </Link>
        </Reveal>

        <ul className={styles.board}>
          {picks.map((item, i) => (
            <li key={item.id} className={styles.slot} style={{ "--r": `${tilt[i]}deg`, "--i": i } as React.CSSProperties}>
              <Link href="/work" className={styles.polaroid} aria-label={`${item.title}: ${item.category}`}>
                <span className={styles.photo}>
                  <Image src={item.photo.src} alt={item.photo.alt} fill sizes="(max-width: 760px) 60vw, 240px" />
                </span>
                <span className={styles.caption}>
                  <span className={styles.name}>{item.title}</span>
                  <span className={styles.cat}>{item.category}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
