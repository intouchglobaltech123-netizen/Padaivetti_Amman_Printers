import { Clock3, PencilRuler, ShieldCheck } from "lucide-react";
/* wording from paprinters.in */
import styles from "./TrustHighlights.module.css";

const highlights = [
  { icon: ShieldCheck, title: "Quality Printing", text: "Sharp, clean prints on good paper — every job is checked before delivery." },
  { icon: PencilRuler, title: "Design Support", text: "Send your content and we help with the layout, or print your ready design." },
  { icon: Clock3, title: "On-Time Delivery", text: "Clear timelines and quick turnaround, so your print is ready when you need it." },
];

export function TrustHighlights() {
  return (
    <section className={styles.strip} aria-label="Why choose PAP">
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
