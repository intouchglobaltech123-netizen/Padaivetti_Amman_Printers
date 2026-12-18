import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { business, links, quoteHref } from "@/data/site";
import styles from "./QuoteBand.module.css";

/** A short call to action that closes the home page and the inner pages. */
export function QuoteBand({ title = "Have something to print?" }: { title?: string }) {
  return (
    <section className={styles.band} aria-labelledby="quote-band-title">
      <div className={`container ${styles.inner}`}>
        <div>
          <p className={styles.eyebrow}>Get a quote</p>
          <h2 id="quote-band-title" className={styles.title}>
            {title}
          </h2>
          <p className={styles.lead}>
            Tell us what you need. We reply with a price and a delivery date, usually the same day.
          </p>
        </div>
        <div className={styles.actions}>
          <Link href={quoteHref} className="btn btn-primary">
            Get a quote <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a href={links.whatsapp} className={`btn ${styles.ghost}`} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} /> WhatsApp
          </a>
          <a href={links.tel} className={`btn ${styles.ghost}`}>
            <Phone size={18} aria-hidden="true" /> {business.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
