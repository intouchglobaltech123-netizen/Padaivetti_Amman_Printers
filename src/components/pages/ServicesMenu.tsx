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

/** The Services page: a printer's rate-card style menu, with the intro pinned on the left. */
export function ServicesMenu() {
  return (
    <section className={`page-top ${styles.menu}`} aria-labelledby="services-title">
      <div className={`container ${styles.layout}`}>
        <aside className={styles.side}>
          <p className={styles.eyebrow}>What we print</p>
          <h1 id="services-title" className={styles.title}>
            Everything your business needs <em>on paper.</em>
          </h1>
          <p className={styles.lead}>
            Offset and digital printing with precise colour and consistent quality, from a box of visiting cards to a
            festival order.
          </p>
          <div className={styles.actions}>
            <Link href={quoteHref} className="hook-btn is-light">
              Get a quote
              <span className="hook-ico">
                <ArrowRight size={18} aria-hidden="true" />
              </span>
            </Link>
            <a href={links.tel} className={styles.call}>
              <Phone size={16} aria-hidden="true" /> {business.phoneDisplay}
            </a>
          </div>
        </aside>

        <ol className={styles.list}>
          {services.map((service, i) => {
            const Icon = icons[service.icon];
            return (
              <Reveal as="li" key={service.id} className={styles.item} delay={(i % 4) * 60}>
                <span className={styles.no}>{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.icon}>
                  <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span className={styles.body}>
                  <h2 className={styles.name}>{service.title}</h2>
                  <p className={styles.text}>{service.description}</p>
                </span>
                <EnquireLink service={service.formValue} className={styles.enquire}>
                  Enquire <ArrowRight size={15} aria-hidden="true" />
                  <span className="sr-only"> about {service.title}</span>
                </EnquireLink>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
