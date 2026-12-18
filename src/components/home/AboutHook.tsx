import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarRange, Clock, Languages, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { business } from "@/data/site";
import styles from "./AboutHook.module.css";

const pillars = ["Design", "Print", "Brand", "Grow"];

/** Home page: who we are, side by side with our press and our founder, and a link to the About page. */
export function AboutHook() {
  const facts = [
    { icon: CalendarRange, label: "Established", value: String(business.established) },
    { icon: Clock, label: "Shop timing", value: business.hoursShort },
    { icon: Phone, label: "Call us", value: business.phoneDisplay, href: `tel:${business.phoneE164}` },
    { icon: Languages, label: "We speak", value: business.languages },
  ];
  return (
    <section id="about" className={`section ${styles.about}`} aria-labelledby="about-title">
      <div className={`container ${styles.layout}`}>
        <Reveal className={styles.visual} variant="scale">
          <span className={styles.press}>
            <Image src="/images/work-offset.jpg" alt="Offset printing at PA Printers, Erode" fill sizes="(max-width: 960px) 100vw, 560px" />
          </span>
          <span className={styles.founder}>
            <span className={styles.avatar}>
              <Image src="/images/founder.jpg" alt={business.proprietor} fill sizes="56px" />
            </span>
            <span>
              <strong>{business.proprietor}</strong>
              <small>Founder &amp; Proprietor</small>
            </span>
          </span>
          <span className={styles.est} aria-hidden="true">
            <small>Since</small>
            {business.established}
          </span>
        </Reveal>

        <Reveal className={styles.copy} delay={120}>
          <p className={styles.eyebrow}>About us</p>
          <h2 id="about-title" className={styles.title}>
            Quality printing, <em>fast and friendly.</em>
          </h2>
          <p className={styles.lead}>
            {business.name} is a professional offset and digital printing company in Erode, established in{" "}
            {business.established}. Precise colour, high-resolution output and consistent quality on every paper and
            finish.
          </p>

          <ul className={styles.facts}>
            {facts.map(({ icon: Icon, label, value, href }) => (
              <li key={label}>
                <span className={styles.factIcon}>
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span>
                  <small>{label}</small>
                  {href ? <a href={href}>{value}</a> : <strong>{value}</strong>}
                </span>
              </li>
            ))}
          </ul>

          <div className={styles.foot}>
            <ul className={styles.pillars} aria-label="Our belief">
              {pillars.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <Link href="/about" className="hook-btn">
              Our story &amp; founder
              <span className="hook-ico">
                <ArrowRight size={18} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
