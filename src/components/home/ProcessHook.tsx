import Link from "next/link";
import { ArrowRight, FileCheck2, MessagesSquare, PackageCheck, Printer } from "lucide-react";
import { steps } from "@/data/site";
import styles from "./ProcessHook.module.css";

const icons = [MessagesSquare, FileCheck2, Printer, PackageCheck];

/** Home page: the four steps as tear-off job tickets, with a spinning badge that opens the How it works page. */
export function ProcessHook() {
  return (
    <section id="how-it-works" className={`section ${styles.process}`} aria-labelledby="process-title">
      <div className="container">
        <div className={styles.head}>
          <div>
            <p className={styles.eyebrow}>How it works</p>
            <h2 id="process-title" className={styles.title}>
              Four steps. <em>Zero guesswork.</em>
            </h2>
          </div>

          <Link href="/how-it-works" className={styles.badge} aria-label="How we work">
            <svg viewBox="0 0 120 120" className={styles.ring} aria-hidden="true">
              <defs>
                <path id="hw-circle" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
              </defs>
              <text>
                <textPath href="#hw-circle">HOW WE WORK • HOW WE WORK • HOW WE WORK •</textPath>
              </text>
            </svg>
            <span className={styles.core}>
              <ArrowRight size={24} aria-hidden="true" />
            </span>
          </Link>
        </div>

        <ol className={styles.tickets}>
          {steps.map((step, i) => {
            const Icon = icons[i];
            return (
              <li key={step.number} className={styles.ticket}>
                <span className={styles.stub} aria-hidden="true">
                  <span className={styles.no}>{step.number}</span>
                </span>
                <span className={styles.body}>
                  <span className={styles.icon}>
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <strong className={styles.name}>{step.title}</strong>
                  <span className={styles.text}>{step.text}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
