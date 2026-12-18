import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import styles from "./PageHeader.module.css";

type Props = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  /** the name shown after "Home" in the breadcrumb */
  crumb: string;
};

/** The royal-blue banner that opens every inner page (Work, Services, About…). */
export function PageHeader({ eyebrow, title, lead, crumb }: Props) {
  return (
    <section className={styles.header} data-header-dark data-header-clear aria-labelledby="page-title">
      <Image src="/images/press/hall.webp" alt="" fill priority sizes="100vw" className={styles.photo} />
      <span className={styles.tint} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <nav aria-label="Breadcrumb">
          <ol className={styles.crumbs}>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-current="page">
              <ChevronRight size={14} aria-hidden="true" />
              {crumb}
            </li>
          </ol>
        </nav>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1 id="page-title" className={styles.title}>
          {title}
        </h1>
        {lead && <p className={styles.lead}>{lead}</p>}
      </div>
    </section>
  );
}
