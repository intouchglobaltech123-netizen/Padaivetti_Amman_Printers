import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { workItems } from "@/data/site";
import styles from "./WorkHook.module.css";

/** Home page: five recent jobs in a tidy grid, one large and four small, with a link to the full portfolio. */
export function WorkHook() {
  const picks = workItems.slice(0, 5);
  return (
    <section id="work" className={`section ${styles.work}`} aria-labelledby="work-title">
      <div className="container">
        <div className="v3-head">
          <div>
            <p className="v3-eyebrow">Selected work</p>
            <h2 id="work-title" className="v3-title">
              Recent Projects
            </h2>
            <p className="v3-lead">Packaging, calendars and cards we have printed for businesses across Erode.</p>
          </div>
          <Link href="/work" className="hook-btn">
            View portfolio
            <span className="hook-ico">
              <ArrowRight size={18} aria-hidden="true" />
            </span>
          </Link>
        </div>

        <ul className={styles.grid}>
          {picks.map((item, i) => (
            <Reveal as="li" key={item.id} className={`${styles.card} ${i === 0 ? styles.big : ""}`} delay={i * 70} variant="scale">
              <Link href="/work" className={styles.link}>
                <span className={styles.photo}>
                  <Image
                    src={item.photo.src}
                    alt={item.photo.alt}
                    fill
                    sizes={i === 0 ? "(max-width: 860px) 100vw, 560px" : "(max-width: 860px) 50vw, 280px"}
                  />
                </span>
                <span className={styles.caption}>
                  <span className={styles.cat}>{item.category}</span>
                  <span className={styles.name}>{item.title}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
