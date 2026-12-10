import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { heroDesigns, type HeroDesign, type HeroId } from "@/components/heroes";
import { TrustHighlights } from "@/components/sections/TrustHighlights";
import { activeHero } from "@/data/site";
import styles from "./heroes.module.css";

export const metadata: Metadata = {
  title: "Hero designs",
  description: "Compare every home-page hero design for PA Printers.",
  robots: { index: false, follow: false },
};

/** Side-by-side comparison of every hero design (not linked from the site). */
export default function HeroesPage() {
  const entries = Object.entries(heroDesigns) as [HeroId, HeroDesign][];
  return (
    <>
      <Navbar onHome={false} />
      <main id="main" className={styles.main}>
        <header className={`container ${styles.intro}`}>
          <p className="eyebrow">Design review</p>
          <h1 className={styles.title}>Home page hero designs</h1>
          <p className={styles.lead}>
            {entries.length} designs, all built from the same Next.js components the site uses. To switch the home page,
            set <code>activeHero</code> in <code>src/data/site.ts</code> to one of the ids below.
          </p>
          <nav className={styles.jump} aria-label="Jump to a design">
            {entries.map(([id, d], i) => (
              <a key={id} href={`#design-${id}`}>
                <span>{String(i + 1).padStart(2, "0")}</span> {d.name}
              </a>
            ))}
          </nav>
        </header>

        {entries.map(([id, d], i) => {
          const Design = d.Component;
          return (
            <section key={id} id={`design-${id}`} className={styles.design} aria-labelledby={`design-${id}-name`}>
              <div className={`container ${styles.label}`}>
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h2 id={`design-${id}-name`}>
                    {d.name} {id === activeHero && <em className={styles.live}>On the home page</em>}
                  </h2>
                  <p>
                    {d.description} <code>activeHero = &quot;{id}&quot;</code>
                  </p>
                </div>
              </div>
              <div className={styles.frame}>
                <Design id={`hero-${id}`} />
                {!d.includesHighlights && <TrustHighlights />}
              </div>
            </section>
          );
        })}
      </main>
      <Footer />
    </>
  );
}
