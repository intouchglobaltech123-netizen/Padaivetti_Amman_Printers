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
      <section className={`page-top ${styles.intro}`} aria-labelledby="work-title">
        <div className={`container ${styles.introGrid}`}>
          <div>
            <p className={styles.eyebrow}>Our work</p>
            <h1 id="work-title" className={styles.title}>
              Every job, printed <em>like it&rsquo;s our own.</em>
            </h1>
          </div>
          <div className={styles.introSide}>
            <p className={styles.lead}>
              Packaging, calendars, cards and gifts for businesses across Erode. Tap any photo to see it up close.
            </p>
            <dl className={styles.stats}>
              <div>
                <dt>Projects</dt>
                <dd>{String(workItems.length).padStart(2, "0")}</dd>
              </div>
              <div>
                <dt>Kinds of print</dt>
                <dd>{String(categories).padStart(2, "0")}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <ol className={`container ${styles.list}`}>
        {workItems.map((item, i) => (
          <Reveal as="li" key={item.id} className={`${styles.row} ${i % 2 ? styles.flip : ""}`}>
            <button type="button" className={styles.photo} onClick={() => setOpen(i)} aria-label={`View ${item.title} photo`}>
              <Image src={item.photo.src} alt={item.photo.alt} fill sizes="(max-width: 860px) 100vw, 640px" />
              <span className={styles.zoom} aria-hidden="true">
                <Expand size={18} />
              </span>
            </button>
            <div className={styles.story}>
              <span className={styles.no} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className={styles.cat}>{item.category}</p>
              <h2 className={styles.name}>{item.title}</h2>
              <p className={styles.blurb}>{blurbs[item.id]}</p>
              <Link href={quoteHref} className={styles.like}>
                Want something like this? <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        ))}
      </ol>

      <WorkLightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </div>
  );
}
