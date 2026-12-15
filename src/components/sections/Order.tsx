import { Check, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { business, links } from "@/data/site";
import { OrderForm } from "./OrderForm";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import styles from "./Order.module.css";

const assurances = [
  "Help choosing the right paper, size and finish",
  "Printing starts only after you approve the proof",
  "Wholesale and retail orders welcome",
];

export function Order() {
  return (
    <section id="order" className={`section ${styles.order}`} aria-labelledby="order-title">
      <svg className={styles.bands} viewBox="0 0 400 400" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
        <path d="M0 150 C120 190 230 290 270 400" stroke="#D6B45C" strokeWidth="3" fill="none" />
        <path d="M0 176 C112 214 210 300 242 400" stroke="#1596B5" strokeWidth="14" fill="none" />
        <path d="M0 204 C100 240 186 314 212 400" stroke="#D10D25" strokeWidth="12" fill="none" />
      </svg>

      <div className={`container ${styles.layout}`}>
        <Reveal className={styles.intro}>
          <p className="eyebrow">Start an order</p>
          <h2 id="order-title" className={`section-title ${styles.title}`}>
            Let&rsquo;s Bring Your Ideas to Print.
          </h2>
          <p className={styles.lead}>
            Tell us what you need and we&rsquo;ll get back to you with the best options, pricing and timeline for your
            order.
          </p>

          <ul className={styles.assurances}>
            {assurances.map((item) => (
              <li key={item}>
                <span className={styles.tick}>
                  <Check size={14} strokeWidth={3} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className={styles.quick}>
            <p className={styles.quickLabel}>Prefer to talk?</p>
            <div className={styles.quickActions}>
              <a href={links.tel} className="btn btn-ghost-light btn-sm">
                <Phone size={16} aria-hidden="true" /> {business.phoneDisplay}
              </a>
              <a href={links.whatsapp} className="btn btn-ghost-light btn-sm" target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={16} aria-hidden="true" /> WhatsApp
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal className={styles.formCard} delay={120}>
          <OrderForm />
        </Reveal>
      </div>
    </section>
  );
}
