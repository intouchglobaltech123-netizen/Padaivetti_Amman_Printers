import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { links, quoteHref } from "@/data/site";
import styles from "./QuoteBand.module.css";

/** The closing "get a quote" band: brand red, with a slowly spinning badge. */
export function QuoteBand({ title = "Have something to print?" }: { title?: string }) {
  return (
    <section className={styles.band} aria-labelledby="quote-band-title">
      <div className="container">
        <div className={styles.card}>
          <div className={styles.pitch}>
            <p className={styles.eyebrow}>Free quote</p>
            <h2 id="quote-band-title" className={styles.title}>
              {title}
            </h2>
            <p className={styles.lead}>Tell us what you need. We reply with the best options, a price and a delivery date.</p>
            <div className={styles.actions}>
              <Link href={quoteHref} className={styles.primary}>
                Request a quote <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a href={links.whatsapp} className={styles.secondary} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> WhatsApp
              </a>
            </div>
          </div>

          <Link href={quoteHref} className={styles.badge} aria-label="Get a free quote">
            <svg viewBox="0 0 120 120" className={styles.ring} aria-hidden="true">
              <defs>
                <path id="quote-ring" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
              </defs>
              <text>
                <textPath href="#quote-ring">GET A FREE QUOTE • GET A FREE QUOTE •</textPath>
              </text>
            </svg>
            <span className={styles.core}>
              <ArrowRight size={26} aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
