import { ArrowUp, Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { business, fullAddress, links, navLinks, services } from "@/data/site";
import styles from "./Footer.module.css";

export function Footer({ top }: { onHome?: boolean; /** colour of the section above, shown behind the wave */ top?: string } = {}) {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} style={top ? ({ "--footer-top": top } as React.CSSProperties) : undefined}>
      <svg className={styles.wave} viewBox="0 0 1280 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 120 C300 20 800 0 1280 60 L1280 120Z" fill="#D6B45C" />
        <path d="M0 120 C300 30 800 12 1280 72 L1280 120Z" fill="#FFFFFF" />
        <path d="M0 120 C300 40 800 22 1280 82 L1280 120Z" fill="#1596B5" />
        <path d="M0 120 C300 56 800 40 1280 96 L1280 120Z" fill="#D10D25" />
        <path d="M0 120 C300 72 800 58 1280 108 L1280 120Z" fill="#051533" />
      </svg>

      <div className={`container ${styles.grid}`}>
        <div className={styles.brandCol}>
          <a href="/" className={styles.logoTile} aria-label={`${business.name} — back to top`}>
            <Logo decorative />
          </a>
          <p className={styles.about}>
            {business.promise} {business.name} is an offset &amp; digital printing company in Erode, established in{" "}
            {business.established}. Design • Print • Brand • Grow.
          </p>
        </div>

        <nav aria-label="Footer" className={styles.col}>
          <h2 className={styles.heading}>Quick links</h2>
          <ul>
            {navLinks.map((l) => (
              <li key={l.id}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/work">Our work</Link>
            </li>
            <li>
              <Link href="/how-it-works">How it works</Link>
            </li>
          </ul>
        </nav>

        <div className={styles.col}>
          <h2 className={styles.heading}>Services</h2>
          <ul>
            {services.slice(0, 6).map((s) => (
              <li key={s.id}>
                <Link href="/services">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h2 className={styles.heading}>Contact</h2>
          <ul className={styles.contactList}>
            <li>
              <Phone size={16} aria-hidden="true" />
              <a href={links.tel}>{business.phoneDisplay}</a>
            </li>
            <li>
              <Mail size={16} aria-hidden="true" />
              <a href={links.mailto} className={styles.email}>
                {business.email}
              </a>
            </li>
            <li>
              <Clock size={16} aria-hidden="true" />
              <span>{business.hours}</span>
            </li>
            <li>
              <MapPin size={16} aria-hidden="true" />
              <a href={links.maps} target="_blank" rel="noopener noreferrer">
                {fullAddress}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>
          © {year} {business.name} ({business.legalName}). All rights reserved.
        </p>
        <p className={styles.gst}>GSTIN: {business.gstin}</p>
        <a href="#" className={styles.toTop}>
          Back to top <ArrowUp size={16} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
