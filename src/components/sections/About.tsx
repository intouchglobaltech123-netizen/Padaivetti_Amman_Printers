import Image from "next/image";
import { Building2, Clock3, Flower2, Layers, PencilRuler, Quote, ShieldCheck, Store } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { business } from "@/data/site";
import styles from "./About.module.css";

/* wording from paprinters.in */
const features = [
  { icon: ShieldCheck, title: "Quality Printing", text: "Sharp, clean prints on good paper — every job is checked before delivery." },
  { icon: PencilRuler, title: "Design Support", text: "Send your content and we help with the layout, or print your ready design." },
  { icon: Layers, title: "Offset & Digital", text: "Offset for large quantities at the best rate, digital for quick short runs." },
  { icon: Clock3, title: "On-Time Delivery", text: "Clear timelines and quick turnaround, so your print is ready when you need it." },
];

const audiences = [
  { icon: Store, title: "Shops & Small Businesses", text: "Visiting cards, bill books, pamphlets and product stickers." },
  { icon: Building2, title: "Companies & Offices", text: "Letterheads, envelopes, invoice books and bulk offset printing." },
  { icon: Flower2, title: "Temples & Functions", text: "Festival notices, invitations and vibhuti covers." },
];

export function About() {
  return (
    <section id="about" className={`section ${styles.about}`} aria-labelledby="about-title">
      <div className={`container ${styles.layout}`}>
        <Reveal className={styles.company}>
          <p className="eyebrow">About us</p>
          <h2 id="about-title" className={`section-title ${styles.title}`}>
            Your Local Printing Press
          </h2>
          <p className={styles.lead}>{business.description}</p>

          <ul className={styles.features}>
            {features.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <span className={styles.featureIcon}>
                  <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span>
                  <strong>{title}</strong>
                  {text}
                </span>
              </li>
            ))}
          </ul>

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

          <h3 className={styles.serveTitle}>Who We Serve</h3>
          <ul className={styles.serve}>
            {audiences.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                <strong>{title}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </Reveal>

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
      </div>
    </section>
  );
}
