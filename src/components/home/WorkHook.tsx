"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { workItems } from "@/data/site";
import styles from "./WorkHook.module.css";

/** Home page: recent jobs as tall panels side by side; the one you point at opens wide. */
export function WorkHook() {
  const picks = workItems.slice(0, 5);
  const [active, setActive] = useState(0);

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

        <ul className={styles.panels}>
          {picks.map((item, i) => (
            <li
              key={item.id}
              className={`${styles.panel} ${i === active ? styles.open : ""}`}
              onMouseEnter={() => setActive(i)}
            >
              <Link
                href="/work"
                className={styles.link}
                onClick={(e) => {
                  // first tap on a closed panel (phones) just opens it
                  if (i !== active) {
                    e.preventDefault();
                    setActive(i);
                  }
                }}
                aria-label={`${item.title}: ${item.category}`}
              >
                <Image src={item.photo.src} alt={item.photo.alt} fill sizes="(max-width: 760px) 100vw, 620px" />
                <span className={styles.shade} aria-hidden="true" />
                <span className={styles.no} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={styles.side} aria-hidden="true">
                  {item.title}
                </span>
                <span className={styles.caption}>
                  <span className={styles.cat}>{item.category}</span>
                  <span className={styles.name}>{item.title}</span>
                </span>
                <span className={styles.go} aria-hidden="true">
                  <ArrowUpRight size={20} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
