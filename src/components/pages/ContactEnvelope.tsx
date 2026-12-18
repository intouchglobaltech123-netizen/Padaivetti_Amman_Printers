import { Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { business, links } from "@/data/site";
import styles from "./ContactEnvelope.module.css";

/** The Contact page: an envelope opens by itself and our visiting card rises out of it. */
export function ContactEnvelope() {
  // opens a new message to us in Gmail (web on laptops, the Gmail app on most phones)
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(business.email)}&su=${encodeURIComponent("Printing enquiry")}`;
  const address = `No. ${business.address.line1.replace(/^No\.\s*/, "")}, ${business.address.line2}, ${business.address.city} – ${business.address.postalCode}`;
  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className="v3-eyebrow">Contact</p>
          <h1 id="contact-title" className={styles.title}>
            You&rsquo;ve got mail.
          </h1>
          <p className={styles.lead}>{address}</p>
          <ul className={styles.badges}>
            <li>
              <span className={styles.dot} aria-hidden="true" /> {business.hoursShort}
            </li>
            <li>Same-day reply</li>
            <li>{business.languages.replace(" & ", " · ").replace(", ", " · ")}</li>
          </ul>
          <div className={styles.actions}>
            <a href={links.tel} className={`${styles.btn} ${styles.call}`}>
              <Phone size={22} aria-hidden="true" /> Call
            </a>
            <a href={links.whatsapp} className={`${styles.btn} ${styles.wa}`} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={22} /> WhatsApp
            </a>
            <a href={links.maps} className={`${styles.btn} ${styles.dir}`} target="_blank" rel="noopener noreferrer">
              <MapPin size={22} aria-hidden="true" /> Directions
            </a>
            <a href={gmail} className={`${styles.btn} ${styles.mail}`} target="_blank" rel="noopener noreferrer">
              <Mail size={22} aria-hidden="true" /> Email
            </a>
          </div>
        </div>

        <div className={styles.envelope}>
          <span className={styles.back} aria-hidden="true" />
          <span className={styles.flap} aria-hidden="true" />
          <div className={styles.card}>
            <p className={styles.name}>PA Printers</p>
            <p className={styles.tag}>Offset &amp; Digital Printing</p>
            <ul className={styles.rows}>
              <li>
                <a href={links.tel}>
                  <Phone size={15} aria-hidden="true" /> {business.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={gmail} target="_blank" rel="noopener noreferrer">
                  <Mail size={15} aria-hidden="true" /> {business.email}
                </a>
              </li>
              <li>
                <a href={links.maps} target="_blank" rel="noopener noreferrer">
                  <MapPin size={15} aria-hidden="true" /> {business.address.line1.replace(/^No\.\s*/, "")}, {business.address.line2},{" "}
                  {business.address.city}
                </a>
              </li>
            </ul>
            <span className={styles.cmyk} aria-hidden="true" />
          </div>
          <span className={styles.front} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
