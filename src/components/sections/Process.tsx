import Link from "next/link";
import { ArrowRight, FileCheck2, MessagesSquare, PackageCheck, Printer } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { steps } from "@/data/site";
import { ProcessTimeline } from "./ProcessTimeline";
import styles from "./Process.module.css";

const stepIcons = [MessagesSquare, FileCheck2, Printer, PackageCheck];

/** `teaser`: on the home page the heading links to the full How it works page */
export function Process({ teaser = false }: { teaser?: boolean }) {
  return (
    <section id="how-it-works" className={`section ${styles.process}`} data-tone={teaser ? "royal" : undefined} aria-labelledby="process-title">
      <div className="container">
        <SectionHeading
          eyebrow="How it works"
          title="From idea to print in four simple steps."
          titleId="process-title"
          action={
            teaser ? (
              <Link href="/how-it-works" className="text-link">
                How we work <ArrowRight size={17} aria-hidden="true" />
              </Link>
            ) : undefined
          }
        />

        <ProcessTimeline>
          {steps.map((step, i) => {
            const Icon = stepIcons[i];
            return (
              <li key={step.number} className={styles.step} style={{ "--i": i } as React.CSSProperties}>
                <div className={styles.node}>
                  <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                  <span className={styles.number}>{step.number}</span>
                </div>
                <div className={styles.body}>
                  <p className={styles.kicker} aria-hidden="true">
                    Step {step.number}
                  </p>
                  <h3 className={styles.title}>{step.title}</h3>
                  <p className={styles.text}>{step.text}</p>
                </div>
              </li>
            );
          })}
        </ProcessTimeline>
      </div>
    </section>
  );
}
