import { Clock3, PencilRuler, ShieldCheck } from "lucide-react";
import styles from "./TrustHighlights.module.css";

const highlights = [
  { icon: ShieldCheck, title: "Quality First", text: "Premium materials and sharp finishing on every job." },
  { icon: PencilRuler, title: "Custom Solutions", text: "Tailored prints that match your brand identity." },
  { icon: Clock3, title: "On-Time Delivery", text: "We value your time as much as you do." },
];

export function TrustHighlights({ tone }: { tone?: "royal" }) {
  return (
    <section className={styles.strip} data-tone={tone} aria-label="Why choose PAP">
      <ul className={`container ${styles.list}`}>
        {highlights.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className={styles.item} style={{ "--i": i } as React.CSSProperties}>
            <span className={styles.icon}>
              <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className={styles.copy}>
              <strong>{title}</strong>
              <span className={styles.text}>{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
