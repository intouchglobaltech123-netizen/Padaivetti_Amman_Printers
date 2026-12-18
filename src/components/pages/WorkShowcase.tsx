"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Expand } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { WorkLightbox } from "@/components/sections/WorkLightbox";
import { quoteHref, workItems } from "@/data/site";
import styles from "./WorkShowcase.module.css";

const blurbs: Record<string, string> = {
  "union-bank": "Branded glass gift jars for Union Bank of India customers, with a printed box sleeve and a label on every jar.",
  radiant: "A clean, confident visiting card designed and printed for Radiant Dental Clinic in Erode.",
  dhanalakshmi: "A 2027 daily sheet calendar finished with a gold-foil logo for Sri Dhanalakshmi Jewellery.",
  gaming: "Rounded-corner visiting cards with a scannable QR code, packed neatly in their own box.",
  viji: "Printed sapling gift boxes with a thank-you tag, made for Viji Consultant's clients.",
  "card-box": "Business cards printed and packed in a branded box for Skandha Trading Consultancy.",
};

/** The Work page: every project as its own spread, photo on one side and the story on the other. */
export function WorkShowcase() {
  const [open, setOpen] = useState<number | null>(null);
  const items = workItems.map((w) => ({ src: w.photo.src, alt: w.photo.alt, title: w.title, category: w.category }));
  const categories = new Set(workItems.map((w) => w.category)).size;

  return (
    <div className={styles.page}>
      <section className={`page-top ${styles.section}`} aria-labelledby="work-title">
        <div className="container">
          <div className="v3-head">
            <div>
              <p className="v3-eyebrow">Portfolio</p>
              <h1 id="work-title" className="v3-title">
                Our Work
              </h1>
              <p className="v3-lead">
                A selection of packaging, calendars, cards and gifts printed for businesses across Erode.
              </p>
            </div>
            <dl className={styles.stats}>
              <div>
                <dd>{String(workItems.length).padStart(2, "0")}</dd>
                <dt>Projects</dt>
              </div>
              <div>
                <dd>{String(categories).padStart(2, "0")}</dd>
                <dt>Print categories</dt>
              </div>
            </dl>
          </div>

          <ul className={styles.grid}>
            {workItems.map((item, i) => (
              <Reveal as="li" key={item.id} className={styles.card} delay={(i % 3) * 80}>
                <button type="button" className={styles.frame} onClick={() => setOpen(i)} aria-label={`View ${item.title} photo`}>
                  <span className={styles.photo}>
                    <Image src={item.photo.src} alt={item.photo.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px" />
                  </span>
                  <span className={styles.zoom} aria-hidden="true">
                    <Expand size={16} />
                  </span>
                </button>
                <div className={styles.body}>
                  <p className={styles.meta}>
                    <span className={styles.no}>No. {String(i + 1).padStart(2, "0")}</span>
                    <span className={styles.cat}>{item.category}</span>
                  </p>
                  <h2 className={styles.name}>{item.title}</h2>
                  <p className={styles.blurb}>{blurbs[item.id]}</p>
                  <Link href={quoteHref} className={styles.like}>
                    Request a similar print <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <WorkLightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </div>
  );
}
