import Link from "next/link";
import { ArrowRight, Check, FileCheck2, MessagesSquare, PackageCheck, Printer } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { quoteHref, steps } from "@/data/site";
import styles from "./ProcessJourney.module.css";

const icons = [MessagesSquare, FileCheck2, Printer, PackageCheck];

const roles = [
  { you: "Tell us the product, size, quantity and the date you need it.", we: "Suggest the right paper and finish, and send a price." },
  { you: "Check the proof and ask for any change.", we: "Prepare the design proof for your review." },
  { you: "Relax: nothing is printed until you said yes.", we: "Print offset or digitally, then finish and check every piece." },
  { you: "Collect from our shop or receive the delivery.", we: "Pack your order neatly, ready on the agreed date." },
];

const checklist = [
  "What you want printed, and the size",
  "How many copies you need",
  "Paper or finish you like (or ask us)",
  "Your logo, text or design files",
  "The date you need it by",
];

/** The How it works page: one journey line with each step as a card, then what to send us. */
export function ProcessJourney() {
  return (
    <div className={styles.page}>
      <section className={`page-top ${styles.intro}`} aria-labelledby="how-title">
        <div className={`container ${styles.introGrid}`}>
          <div>
            <p className={styles.eyebrow}>How it works</p>
            <h1 id="how-title" className={styles.title}>
              From your idea <em>to your hands.</em>
            </h1>
          </div>
          <div>
            <p className={styles.lead}>
              Four clear steps, and you approve the design before a single sheet is printed. Here is who does what.
            </p>
            <Link href={quoteHref} className="hook-btn">
              Start step one
              <span className="hook-ico">
                <ArrowRight size={18} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <ol className={`container ${styles.journey}`}>
        {steps.map((step, i) => {
          const Icon = icons[i];
          return (
            <Reveal as="li" key={step.number} className={`${styles.step} ${i % 2 ? styles.right : ""}`}>
              <span className={styles.node} aria-hidden="true">
                {step.number}
              </span>
              <div className={styles.card}>
                <div className={styles.cardHead}>
                  <span className={styles.icon}>
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <p className={styles.kicker}>Step {step.number}</p>
                    <h2 className={styles.name}>{step.title}</h2>
                  </div>
                </div>
                <p className={styles.text}>{step.text}</p>
                <dl className={styles.roles}>
                  <div>
                    <dt>You</dt>
                    <dd>{roles[i].you}</dd>
                  </div>
                  <div>
                    <dt>We</dt>
                    <dd>{roles[i].we}</dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          );
        })}
      </ol>

      <section className={styles.ready} aria-labelledby="ready-title">
        <div className={`container ${styles.readyGrid}`}>
          <div>
            <p className={styles.eyebrow}>Before you call</p>
            <h2 id="ready-title" className={styles.readyTitle}>
              Have these handy for a <em>faster quote.</em>
            </h2>
          </div>
          <ul className={styles.check}>
            {checklist.map((c) => (
              <li key={c}>
                <span>
                  <Check size={14} strokeWidth={3} aria-hidden="true" />
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
