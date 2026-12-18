import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { business, links, quoteHref } from "@/data/site";
import styles from "./QuoteBand.module.css";

/** The closing call to action on the home page and inner pages. */
export function QuoteBand({ title = "Have something to print?" }: { title?: string }) {
  return (
    <section className={styles.band} aria-labelledby="quote-band-title">
      <div className="container">
        <div className={styles.card}>
          <span className={styles.dots} aria-hidden="true" />
          <div className={styles.pitch}>
            <p className={styles.eyebrow}>Free quote</p>
            <h2 id="quote-band-title" className={styles.title}>
              {title}
            </h2>
            <p className={styles.lead}>
              Share the product, size and quantity. We reply with the best options, a price and a delivery date.
            </p>
            <div className={styles.actions}>
              <Link href={quoteHref} className={styles.primary}>
                Request a quote <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a href={links.whatsapp} className={styles.secondary} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> Chat on WhatsApp
              </a>
            </div>
            <p className={styles.meta}>
              <span>
                <Clock size={15} aria-hidden="true" /> {business.hoursShort}
              </span>
              <a href={links.tel}>
                <Phone size={15} aria-hidden="true" /> {business.phoneDisplay}
              </a>
            </p>
          </div>

          <div className={styles.visual} aria-hidden="true">
            <Image src="/images/book-gifts.jpg" alt="" fill sizes="(max-width: 860px) 100vw, 420px" />
          </div>
        </div>
      </div>
    </section>
  );
}
