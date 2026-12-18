"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Expand } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { workItems } from "@/data/site";
import { WorkLightbox } from "./WorkLightbox";
import styles from "./Work.module.css";

const sizes: Record<string, string> = {
  feature: "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 600px",
  standard: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px",
  wide: "(max-width: 1024px) 100vw, 1200px",
};

/** `teaser`: the home page shows five pieces and links to the full gallery */
export function Work({ teaser = false }: { teaser?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const list = teaser ? workItems.slice(0, 5) : workItems;
  const items = list.map((w) => ({ src: w.photo.src, alt: w.photo.alt, title: w.title, category: w.category }));
  return (
    <section id="work" className={`section ${styles.work}`} data-tone={teaser ? "royal" : undefined} aria-labelledby="work-title">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title={
            <>
              Printing That Speaks <br className={styles.br} />
              for Your Brand.
            </>
          }
          titleId="work-title"
          action={
            teaser ? (
              <Link href="/work" className="text-link">
                See all our work <ArrowRight size={17} aria-hidden="true" />
              </Link>
            ) : (
              <Link href="/quote" className="text-link">
                Start your project <ArrowRight size={17} aria-hidden="true" />
              </Link>
            )
          }
        />

        <ul className={styles.grid}>
          {list.map((item, i) => (
            <Reveal
              as="li"
              key={item.id}
              className={`${styles.tile} ${styles[item.layout]}`}
              delay={(i % 3) * 90}
              variant="scale"
            >
              <figure className={styles.figure}>
                <button
                  type="button"
                  className={styles.open}
                  onClick={() => setOpen(i)}
                  aria-label={`View ${item.title} photo`}
                />
                <Image src={item.photo.src} alt={item.photo.alt} fill sizes={sizes[item.layout]} className={styles.img} />
                <figcaption className={styles.caption}>
                  <span className={styles.category}>{item.category}</span>
                  <span className={styles.title}>{item.title}</span>
                </figcaption>
                <span className={styles.badge} aria-hidden="true">
                  <Expand size={17} />
                </span>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
      <WorkLightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  );
}
