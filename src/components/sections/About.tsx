import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { business } from "@/data/site";
import styles from "./About.module.css";

const pillars = ["Design", "Print", "Brand", "Grow"];

/** `teaser`: the home page shows the company story only and links to the About page */
export function About({ teaser = false }: { teaser?: boolean }) {
  return (
    <section id="about" className={`section ${styles.about}`} data-tone={teaser ? "royal" : undefined} aria-labelledby="about-title">
      <div className={`container ${styles.layout} ${teaser ? styles.teaser : ""}`}>
        <Reveal className={styles.company}>
          <p className="eyebrow">About us</p>
          <h2 id="about-title" className={`section-title ${styles.title}`}>
            {business.promise}
          </h2>
          <p className={styles.lead}>
            {business.name} is a professional offset and digital printing company, established in {business.established}.
            We deliver precise colour accuracy, high-resolution output and consistent quality across diverse papers,
            substrates and finishes.
          </p>

          <dl className={styles.facts}>
            <div>
              <dt>Established</dt>
              <dd>{business.established}</dd>
            </div>
            <div>
              <dt>Shop timing</dt>
              <dd>{business.hoursShort}</dd>
            </div>
            <div>
              <dt>Call us</dt>
              <dd>
                <a href={`tel:${business.phoneE164}`}>{business.phoneDisplay}</a>
              </dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>{business.languages}</dd>
            </div>
          </dl>

          <ul className={styles.pillars} aria-label="Our belief">
            {pillars.map((p, i) => (
              <li key={p} style={{ "--i": i } as React.CSSProperties}>
                {p}
              </li>
            ))}
          </ul>
          {teaser && (
            <Link href="/about" className={`text-link ${styles.more}`}>
              Our story &amp; founder <ArrowRight size={17} aria-hidden="true" />
            </Link>
          )}
        </Reveal>

        {!teaser && (
        <Reveal as="article" className={styles.founder} delay={120}>
          <div className={styles.founderHead}>
            <span className={styles.avatar}>
              <Image src="/images/founder.jpg" alt={business.proprietor} width={160} height={160} sizes="64px" />
            </span>
            <div>
              <p className={styles.founderName}>{business.proprietor}</p>
              <p className={styles.founderRole}>Founder &amp; Proprietor, {business.name}</p>
            </div>
            <span className={styles.founderLogo}>
              <Logo decorative />
            </span>
          </div>

          <Quote className={styles.quoteIcon} size={30} aria-hidden="true" />
          <div className={styles.story}>
            <p>
              I&rsquo;m Hirishraj B. I graduated in 2022 and started my career at Wipro as a developer. My career taught
              me discipline, technology and how to work with people — but my heart was in business.
            </p>
            <p>
              So I changed my path, and in 2025 I started PA Printers — Offset &amp; Digital Printing. Today I lead PA
              Printers with one simple belief:
            </p>
          </div>
          <p className={styles.belief}>Design • Print • Brand • Grow</p>
          <p className={styles.note}>
            Under his leadership, PA Printers focuses on quality printing, creative design and helping businesses grow
            their brand.
          </p>
        </Reveal>
        )}
      </div>
    </section>
  );
}
