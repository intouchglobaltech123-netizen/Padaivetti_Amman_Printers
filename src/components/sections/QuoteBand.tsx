import Link from "next/link";
import { ArrowUpRight, FileText, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { business, links, quoteHref } from "@/data/site";
import styles from "./QuoteBand.module.css";

/** The "get a quote" card that closes the home page and the inner pages (sits on beige, flows into the footer). */
export function QuoteBand({ title = "Have something to print?" }: { title?: string }) {
  return (
    <section className={styles.band} aria-labelledby="quote-band-title">
      <div className="container">
        <div className={styles.card}>
          <div className={styles.pitch}>
            <p className={styles.eyebrow}>Get a quote</p>
            <h2 id="quote-band-title" className={styles.title}>
              {title}
            </h2>
            <p className={styles.lead}>
              Tell us what you need. We reply with a price and a delivery date, usually the same day.
            </p>
            <span className={styles.stamp} aria-hidden="true">
              Same-day
              <br />
              reply
            </span>
          </div>

          <ul className={styles.tiles}>
            <li>
              <Link href={quoteHref} className={`${styles.tile} ${styles.quote}`}>
                <span className={styles.ico}>
                  <FileText size={22} aria-hidden="true" />
                </span>
                <span className={styles.text}>
                  <strong>Request a quote</strong>
                  <small>Fill a 1-minute form</small>
                </span>
                <ArrowUpRight className={styles.arrow} size={20} aria-hidden="true" />
              </Link>
            </li>
            <li>
              <a href={links.whatsapp} className={`${styles.tile} ${styles.wa}`} target="_blank" rel="noopener noreferrer">
                <span className={styles.ico}>
                  <WhatsAppIcon size={22} />
                </span>
                <span className={styles.text}>
                  <strong>WhatsApp us</strong>
                  <small>Send photos or files</small>
                </span>
                <ArrowUpRight className={styles.arrow} size={20} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={links.tel} className={`${styles.tile} ${styles.call}`}>
                <span className={styles.ico}>
                  <Phone size={22} aria-hidden="true" />
                </span>
                <span className={styles.text}>
                  <strong>{business.phoneDisplay}</strong>
                  <small>Mon–Sat, 9 AM – 7 PM</small>
                </span>
                <ArrowUpRight className={styles.arrow} size={20} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
