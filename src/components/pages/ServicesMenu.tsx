import { ArrowRight, Flower2, IdCard, Mails, Newspaper, Package, Printer, Receipt, Sticker, type LucideIcon } from "lucide-react";
import { EnquireLink } from "@/components/sections/EnquireLink";
import { Reveal } from "@/components/ui/Reveal";
import { services, type ServiceIcon } from "@/data/site";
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
        </div>

        <ul className={styles.grid}>
          {services.map((service, i) => {
            const Icon = icons[service.icon];
            return (
              <Reveal as="li" key={service.id} className={`${styles.card} ${styles["t" + (i % 4)] ?? ""}`} delay={(i % 2) * 80}>
                <span className={styles.panel}>
                  <Icon size={30} strokeWidth={1.5} aria-hidden="true" />
                  <span className={styles.no}>{String(i + 1).padStart(2, "0")}</span>
                </span>
                <span className={styles.body}>
                  <h2 className={styles.name}>{service.title}</h2>
                  <p className={styles.text}>{service.description}</p>
                </span>
                <EnquireLink service={service.formValue} className={styles.enquire}>
                  <ArrowRight size={18} aria-hidden="true" />
                  <span className="sr-only">Enquire about {service.title}</span>
                </EnquireLink>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
