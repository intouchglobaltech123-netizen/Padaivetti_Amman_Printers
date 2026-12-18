import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EnquireLink } from "@/components/sections/EnquireLink";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/site";
import styles from "./ServicesHook.module.css";

const photos: Record<string, { src: string; alt: string }> = {
  printer: { src: "/images/work-offset.jpg", alt: "Offset press printing sheets" },
  card: { src: "/images/work-cards.jpg", alt: "Printed visiting cards" },
  brochure: { src: "/images/work-brochures.jpg", alt: "Printed brochures and flyers" },
  billbook: { src: "/images/work-stationery.jpg", alt: "Printed business stationery" },
};

/** Home page: the four most asked-for services as photo cards, and a link to all of them. */
export function ServicesHook() {
  const picks = services.slice(0, 4);
  return (
    <section id="services" className={`section ${styles.services}`} aria-labelledby="services-title">
      <div className="container">
        <div className="v3-head">
          <div>
            <p className="v3-eyebrow">What we print</p>
            <h2 id="services-title" className="v3-title">
              Our Services
            </h2>
            <p className="v3-lead">
              From visiting cards to festival prints, everything your business needs on paper, with precise colour and
              consistent quality.
            </p>
          </div>
          <Link href="/services" className="hook-btn">
            View all {services.length} services
            <span className="hook-ico">
              <ArrowRight size={18} aria-hidden="true" />
            </span>
          </Link>
        </div>

        <ul className={styles.grid}>
          {picks.map((service, i) => {
            const photo = photos[service.icon];
            return (
              <Reveal as="li" key={service.id} className={styles.card} delay={i * 80}>
                <span className={styles.photo}>
                  {photo && <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 300px" />}
                  <span className={styles.no}>{String(i + 1).padStart(2, "0")}</span>
                </span>
                <span className={styles.body}>
                  <h3 className={styles.title}>{service.title}</h3>
                  <p className={styles.text}>{service.description}</p>
                  <EnquireLink service={service.formValue} className={styles.link}>
                    Enquire now <ArrowRight size={16} aria-hidden="true" />
                    <span className="sr-only"> about {service.title}</span>
                  </EnquireLink>
                </span>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
