import Link from "next/link";
import { ArrowRight, FileCheck2, MessagesSquare, PackageCheck, Printer } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { steps } from "@/data/site";
import styles from "./ProcessHook.module.css";

const icons = [MessagesSquare, FileCheck2, Printer, PackageCheck];

/** Home page: the four ordering steps as a short numbered path, with a link to the How it works page. */
export function ProcessHook() {
  return (
    <section id="how-it-works" className={`section ${styles.process}`} aria-labelledby="process-title">
      <div className={`container ${styles.layout}`}>
        <Reveal className={styles.intro}>
          <p className="v3-eyebrow">How it works</p>
          <h2 id="process-title" className="v3-title">
            Simple steps from idea to print
          </h2>
          <p className="v3-lead">
            You tell us what you need, approve the proof, and we print and deliver. Nothing is printed until you say yes.
          </p>
          <div className={styles.promise}>
            <strong>100%</strong>
            <span>of orders printed only after your approval</span>
          </div>
          <Link href="/how-it-works" className="hook-btn">
            See how we work
            <span className="hook-ico">
              <ArrowRight size={18} aria-hidden="true" />
            </span>
          </Link>
        </Reveal>

        <ol className={styles.path}>
          {steps.map((step, i) => {
            const Icon = icons[i];
            return (
              <Reveal as="li" key={step.number} className={styles.step} delay={i * 90}>
                <span className={styles.num}>{step.number}</span>
                <span className={styles.card}>
                  <span className={styles.icon}>
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <strong className={styles.name}>{step.title}</strong>
                    <span className={styles.text}>{step.text}</span>
                  </span>
                </span>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
