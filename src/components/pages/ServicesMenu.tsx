import Link from "next/link";
import { ArrowRight, Flower2, IdCard, Mails, Newspaper, Package, Phone, Printer, Receipt, Sticker, type LucideIcon } from "lucide-react";
import { EnquireLink } from "@/components/sections/EnquireLink";
import { Reveal } from "@/components/ui/Reveal";
import { business, links, quoteHref, services, type ServiceIcon } from "@/data/site";
import styles from "./ServicesMenu.module.css";

const icons: Record<ServiceIcon, LucideIcon> = {
  printer: Printer,
  card: IdCard,
  brochure: Newspaper,
  billbook: Receipt,
  letterhead: Mails,
  sticker: Sticker,
  festival: Flower2,
  cover: Package,
};

/** The Services page: every service as a clean card, with an enquiry button on each. */
export function ServicesMenu() {
  return (
    <section className={`page-top ${styles.menu}`} aria-labelledby="services-title">
      <div className="container">
        <div className="v3-head">
          <div>
            <p className="v3-eyebrow">What we print</p>
            <h1 id="services-title" className="v3-title">
              Our Services
            </h1>
            <p className="v3-lead">
              Offset and digital printing with precise colour and consistent quality, from a box of visiting cards to a
              festival order.
            </p>
          </div>
          <div className={styles.actions}>
            <Link href={quoteHref} className="hook-btn">
              Get a quote
              <span className="hook-ico">
                <ArrowRight size={18} aria-hidden="true" />
              </span>
            </Link>
            <a href={links.tel} className={styles.call}>
              <Phone size={16} aria-hidden="true" /> {business.phoneDisplay}
            </a>
          </div>
        </div>

        <ul className={styles.grid}>
          {services.map((service, i) => {
            const Icon = icons[service.icon];
            return (
              <Reveal as="li" key={service.id} className={styles.card} delay={(i % 4) * 70}>
                <span className={styles.top}>
                  <span className={styles.icon}>
                    <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className={styles.no}>{String(i + 1).padStart(2, "0")}</span>
                </span>
                <h2 className={styles.name}>{service.title}</h2>
                <p className={styles.text}>{service.description}</p>
                <EnquireLink service={service.formValue} className={styles.enquire}>
                  Enquire <ArrowRight size={15} aria-hidden="true" />
                  <span className="sr-only"> about {service.title}</span>
                </EnquireLink>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
