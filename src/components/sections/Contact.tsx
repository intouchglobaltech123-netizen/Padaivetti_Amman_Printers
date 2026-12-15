import { ArrowUpRight, Clock, Mail, MapPin, Phone, ReceiptText, UserRound } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { business, fullAddress, links } from "@/data/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import styles from "./Contact.module.css";

const actions = [
  {
    key: "call",
    icon: Phone,
    label: "Call now",
    value: business.phoneDisplay,
    href: links.tel,
    external: false,
    tone: "red",
  },
  {
    key: "whatsapp",
    icon: WhatsAppIcon,
    label: "WhatsApp enquiry",
    value: "Chat with us",
    href: links.whatsapp,
    external: true,
    tone: "green",
  },
  {
    key: "email",
    icon: Mail,
    label: "Email us",
    value: "Send us your files",
    href: links.mailto,
    external: false,
    tone: "navy",
  },
] as const;

export function Contact() {
  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <svg className={styles.bands} viewBox="0 0 600 320" preserveAspectRatio="xMinYMin slice" aria-hidden="true">
        <path d="M-10 300 C90 150 300 30 610 0" stroke="#D6B45C" strokeWidth="3" fill="none" />
        <path d="M-10 270 C80 130 280 18 610 -24" stroke="#1596B5" strokeWidth="12" fill="none" />
        <path d="M-10 240 C70 112 262 8 610 -46" stroke="#D10D25" strokeWidth="10" fill="none" />
      </svg>

      <div className={`container ${styles.inner}`}>
        <div className={styles.left}>
          <Reveal className={styles.head}>
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title" className={`section-title ${styles.title}`}>
              Visit, call or message us.
            </h2>
            <p className={styles.lead}>
              Drop by our shop in Shastri Nagar, Erode, or reach out — we&rsquo;re happy to help plan your next print
              job.
            </p>
          </Reveal>

          <ul className={styles.actions}>
            {actions.map(({ key, icon: Icon, label, value, href, external, tone }, i) => (
              <Reveal as="li" key={key} delay={i * 80}>
                <a
                  href={href}
                  className={`${styles.action} ${styles[tone]}`}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <span className={styles.actionIcon}>
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className={styles.actionText}>
                    <span className={styles.actionLabel}>{label}</span>
                    <span className={styles.actionValue}>{value}</span>
                  </span>
                  <ArrowUpRight className={styles.actionArrow} size={18} aria-hidden="true" />
                </a>
              </Reveal>
            ))}
          </ul>

          <Reveal as="div" className={styles.card} delay={200}>
            <address className={styles.details}>
              <div className={styles.cardHead}>
                <span className={styles.logo}>
                  <Logo decorative />
                </span>
                <div>
                  <p className={styles.name}>{business.name}</p>
                  <p className={styles.category}>{business.category}</p>
                </div>
              </div>
              <dl className={styles.grid}>
                <div className={styles.wide}>
                  <dt>
                    <MapPin size={14} aria-hidden="true" /> Address
                  </dt>
                  <dd>{fullAddress}</dd>
                </div>
                <div className={styles.wide}>
                  <dt>
                    <Mail size={14} aria-hidden="true" /> Email
                  </dt>
                  <dd>
                    <a href={links.mailto} className={styles.email}>
                      {business.email.split("@")[0]}
                      <wbr />@{business.email.split("@")[1]}
                    </a>
                  </dd>
                </div>
                <div className={styles.wide}>
                  <dt>
                    <Clock size={14} aria-hidden="true" /> Shop timing
                  </dt>
                  <dd>{business.hours}</dd>
                </div>
                <div>
                  <dt>
                    <UserRound size={14} aria-hidden="true" /> Proprietor
                  </dt>
                  <dd>{business.proprietor}</dd>
                </div>
                <div>
                  <dt>
                    <ReceiptText size={14} aria-hidden="true" /> GSTIN
                  </dt>
                  <dd>{business.gstin}</dd>
                </div>
              </dl>
            </address>
          </Reveal>
        </div>

        <Reveal className={styles.mapPanel} delay={120}>
          <iframe
            className={styles.map}
            title={`Map showing ${business.name}, Shastri Nagar, Erode`}
            src={links.mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className={styles.mapBar}>
            <span className={styles.pin}>
              <MapPin size={18} aria-hidden="true" />
            </span>
            <span className={styles.mapText}>
              <strong>Shastri Nagar, Erode</strong>
              Tamil Nadu – {business.address.postalCode}
            </span>
            <a href={links.maps} target="_blank" rel="noopener noreferrer" className="btn btn-navy btn-sm">
              Get directions <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
