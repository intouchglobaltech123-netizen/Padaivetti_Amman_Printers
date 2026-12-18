import Image from "next/image";
import { Quote } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { business, services } from "@/data/site";
import styles from "./AboutStory.module.css";

const values = [
  { name: "Design", line: "We help shape the layout, colours and finish before anything is printed.", tone: "navy" },
  { name: "Print", line: "Offset and digital presses with precise colour and sharp output.", tone: "red" },
  { name: "Brand", line: "Every card, cover and gift carries your name with consistency.", tone: "teal" },
  { name: "Grow", line: "Good print brings customers back. We are here for your next order too.", tone: "gold" },
];

/** The About page: the company, the numbers, the founder's story and what we believe. */
export function AboutStory() {
  const stats = [
    { value: String(business.established), label: "Established" },
    { value: String(services.length), label: "Print services" },
    { value: "3", label: "Languages spoken" },
    { value: "6 days", label: "Open every week" },
  ];

  return (
    <div className={styles.page}>
      <section className={`page-top ${styles.intro}`} aria-labelledby="about-title">
        <div className={`container ${styles.introGrid}`}>
          <Reveal>
            <p className={styles.eyebrow}>About us</p>
            <h1 id="about-title" className={styles.title}>
              A printing press in Erode, <em>run with care.</em>
            </h1>
            <p className={styles.lead}>
              {business.name} is a professional offset and digital printing company, established in{" "}
              {business.established}. We deliver precise colour accuracy, high-resolution output and consistent quality
              across diverse papers, substrates and finishes.
            </p>
            <p className={styles.lead}>
              Find us at {business.address.line1}, {business.address.line2}, {business.address.city}. Open{" "}
              {business.hoursShort}.
            </p>
          </Reveal>

          <Reveal className={styles.visual} variant="scale" delay={100}>
            <span className={styles.photo}>
              <Image src="/images/book-printing.jpg" alt="Printing at PA Printers" fill sizes="(max-width: 900px) 100vw, 520px" />
            </span>
            <span className={styles.logoTile}>
              <Logo decorative />
            </span>
          </Reveal>
        </div>
      </section>

      <section className={styles.stats} aria-label="PA Printers in numbers">
        <dl className={`container ${styles.statsGrid}`}>
          {stats.map((s) => (
            <div key={s.label}>
              <dd>{s.value}</dd>
              <dt>{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.founder} aria-labelledby="founder-title">
        <div className={`container ${styles.founderGrid}`}>
          <Reveal className={styles.person}>
            <span className={styles.portrait}>
              <Image src="/images/founder.jpg" alt={business.proprietor} fill sizes="240px" />
            </span>
            <p className={styles.personName}>{business.proprietor}</p>
            <p className={styles.personRole}>Founder &amp; Proprietor</p>
          </Reveal>

          <Reveal className={styles.story} delay={120}>
            <p className={styles.eyebrow}>The founder</p>
            <h2 id="founder-title" className={styles.storyTitle}>
              From writing code to running a press.
            </h2>
            <Quote className={styles.quoteIcon} size={34} aria-hidden="true" />
            <p>
              I&rsquo;m Hirishraj B. I graduated in 2022 and started my career at Wipro as a developer. My career taught
              me discipline, technology and how to work with people — but my heart was in business.
            </p>
            <p>
              So I changed my path, and in 2025 I started PA Printers — Offset &amp; Digital Printing. Today I lead PA
              Printers with one simple belief:
            </p>
            <p className={styles.belief}>Design • Print • Brand • Grow</p>
          </Reveal>
        </div>
      </section>

      <section className={styles.values} aria-labelledby="values-title">
        <div className="container">
          <h2 id="values-title" className={styles.valuesTitle}>
            What we believe
          </h2>
          <ul className={styles.valueGrid}>
            {values.map((v, i) => (
              <Reveal as="li" key={v.name} className={`${styles.value} ${styles[v.tone]}`} delay={i * 80}>
                <span className={styles.valueNo}>{String(i + 1).padStart(2, "0")}</span>
                <strong>{v.name}</strong>
                <span>{v.line}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
