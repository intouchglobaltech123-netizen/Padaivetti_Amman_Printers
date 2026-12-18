import Link from "next/link";
import { ArrowRight, Flower2, IdCard, Mails, Newspaper, Package, Printer, Receipt, Sticker, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, type ServiceIcon } from "@/data/site";
import { EnquireLink } from "./EnquireLink";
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

/** `teaser`: the home page shows the first four with a link to the full page */
export function Services({ teaser = false }: { teaser?: boolean }) {
  const list = teaser ? services.slice(0, 4) : services;
  return (
    <section id="services" className={`section ${styles.services}`} data-tone={teaser ? "royal" : undefined} aria-labelledby="services-title">
      <div className="container">
        <SectionHeading
          eyebrow="What we print"
          title="Our Services"
          titleId="services-title"
          lead="From visiting cards to festival prints — everything your business and events need on paper, printed with precise colour and consistent quality."
        />

        <ul className={styles.grid}>
          {list.map((service, i) => {
            const Icon = icons[service.icon];
            return (
              <Reveal as="li" key={service.id} className={styles.card} delay={(i % 4) * 80}>
                <span className={styles.index} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={styles.icon}>
                  <Icon size={30} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className={styles.title}>{service.title}</h3>
                <p className={styles.text}>{service.description}</p>
                <EnquireLink service={service.formValue} className={styles.link}>
                  <span className="sr-only">Enquire about {service.title}</span>
                </EnquireLink>
              </Reveal>
            );
          })}
        </ul>

        {teaser && (
          <div className={styles.hookRow}>
            <Link href="/services" className="hook-btn">
              Explore all {services.length} services
              <span className="hook-ico">
                <ArrowRight size={18} aria-hidden="true" />
              </span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
