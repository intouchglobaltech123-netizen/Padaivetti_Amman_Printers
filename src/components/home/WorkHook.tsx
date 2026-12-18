"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { workItems } from "@/data/site";
import styles from "./WorkHook.module.css";

/** Home page: a project spotlight. Pick a job from the list and its photo fills the frame. */
export function WorkHook() {
  const picks = workItems.slice(0, 5);
  const [active, setActive] = useState(0);
  const current = picks[active];

  return (
    <section id="work" className={`section ${styles.work}`} aria-labelledby="work-title">
      <div className="container">
        <div className="v3-head">
          <div>
            <p className="v3-eyebrow">Selected work</p>
            <h2 id="work-title" className="v3-title">
              Recent Projects
            </h2>
          </div>
          <Link href="/work" className="hook-btn">
            View portfolio
            <span className="hook-ico">
              <ArrowRight size={18} aria-hidden="true" />
            </span>
          </Link>
        </div>

        <div className={styles.stage}>
          <div className={styles.frame}>
            {picks.map((item, i) => (
              <Image
                key={item.id}
                src={item.photo.src}
                alt={item.photo.alt}
                fill
                sizes="(max-width: 900px) 100vw, 720px"
                className={i === active ? styles.on : undefined}
                aria-hidden={i !== active}
              />
            ))}
            <div className={styles.label}>
              <span className={styles.cat}>{current.category}</span>
              <span className={styles.name}>{current.title}</span>
            </div>
            <span className={styles.count} aria-hidden="true">
              {String(active + 1).padStart(2, "0")} / {String(picks.length).padStart(2, "0")}
            </span>
          </div>

          <ol className={styles.list}>
            {picks.map((item, i) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`${styles.row} ${i === active ? styles.current : ""}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                >
                  <span className={styles.no}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={styles.rowText}>
                    <strong>{item.title}</strong>
                    <small>{item.category}</small>
                  </span>
                  <ArrowUpRight className={styles.arrow} size={18} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
