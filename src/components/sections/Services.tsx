import { Flower2, IdCard, Mails, Newspaper, Package, Printer, Receipt, Sticker, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { products, services, type ServiceIcon } from "@/data/site";
import { BrowseLink } from "./BrowseLink";
import styles from "./Services.module.css";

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

export function Services() {
  return (
    <section id="services" className={`section ${styles.services}`} aria-labelledby="services-title">
      <div className="container">
        <SectionHeading
          eyebrow="What we print"
          title="Our Services"
          titleId="services-title"
          action={
            <BrowseLink category="all" className="btn btn-outline">
              View all {products.length} products
            </BrowseLink>
          }
        />

        <ul className={styles.grid}>
          {services.map((service, i) => {
            const Icon = icons[service.icon];
            const count = products.filter((p) => p.category === service.id).length;
            return (
              <Reveal as="li" key={service.id} className={styles.card} delay={(i % 4) * 80}>
                <span className={styles.index} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={styles.icon}>
                  <Icon size={30} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <p className={styles.count}>
                  {count} {count === 1 ? "product" : "products"}
                </p>
                <h3 className={styles.title}>{service.title}</h3>
                <p className={styles.text}>{service.description}</p>
                <BrowseLink category={service.id} className={styles.link}>
                  Browse
                  <span className="sr-only"> {service.title}</span>
                </BrowseLink>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
