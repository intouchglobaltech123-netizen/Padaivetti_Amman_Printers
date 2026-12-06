import Image from "next/image";
import styles from "./loading.module.css";

/** Shown while any page or article is loading. */
export default function Loading() {
  return (
    <div className={styles.screen} role="status" aria-live="polite">
      <div className={styles.mark}>
        <span className={styles.ring} aria-hidden="true" />
        <Image src="/images/pa-logo.png" alt="" width={512} height={448} className={styles.logo} loading="eager" />
      </div>
      <p className={styles.name}>PA Printers</p>
      <p className={styles.tag}>Your ideas, perfectly printed</p>
      <div className={styles.bar} aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}
