import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { QuoteBand } from "@/components/sections/QuoteBand";
import { Reveal } from "@/components/ui/Reveal";
import { formatDate, posts } from "@/data/posts";
import styles from "./BlogList.module.css";

export const metadata: Metadata = {
  title: "Blog — Printing Tips & Ideas",
  description:
    "Printing guides, paper and finishing tips, corporate gift ideas and design advice from Padaivetti Amman Printers, Erode.",
  alternates: { canonical: "/blog" },
  openGraph: { url: "/blog", title: "PAP Blog — Printing Tips & Ideas" },
};

export default function BlogPage() {
  const [featured, ...rest] = posts;
  const topics = Array.from(new Set(posts.map((p) => p.category)));

  return (
    <>
      <Navbar onHome={false} current="blog" />
      <main id="main" className={styles.page}>
        <section className={`page-top ${styles.hero}`} aria-labelledby="blog-title">
          <div className={`container ${styles.heroGrid}`}>
            <div>
              <p className="v3-eyebrow">The PAP Blog</p>
              <h1 id="blog-title" className={styles.title}>
                Printing tips, ideas &amp; <em>inspiration.</em>
              </h1>
              <p className={styles.lead}>
                Practical guides on paper, finishing, diaries and corporate gifts, to help you plan prints that make
                your brand stand out.
              </p>
              <ul className={styles.topics} aria-label="Topics">
                {topics.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className={styles.count}>
                <strong>{posts.length}</strong> articles · new guides added regularly
              </p>
            </div>

            {featured && (
              <Reveal as="article" className={styles.featured} variant="scale">
                <Link href={`/blog/${featured.slug}`} className={styles.featuredLink}>
                  <Image src={featured.image.src} alt={featured.image.alt} fill sizes="(max-width: 900px) 100vw, 600px" priority />
                  <span className={styles.flag}>Featured</span>
                  <span className={styles.featuredBody}>
                    <span className={styles.cat}>{featured.category}</span>
                    <span className={styles.featuredTitle}>{featured.title}</span>
                    <span className={styles.meta}>
                      {formatDate(featured.date)} · <Clock size={14} aria-hidden="true" /> {featured.readMinutes} min read
                    </span>
                  </span>
                  <span className={styles.go} aria-hidden="true">
                    <ArrowUpRight size={20} />
                  </span>
                </Link>
              </Reveal>
            )}
          </div>
        </section>

        <section className={`container ${styles.latest}`} aria-labelledby="latest-title">
          <div className={styles.latestHead}>
            <h2 id="latest-title" className={styles.latestTitle}>
              Latest articles
            </h2>
            <span className={styles.rule} aria-hidden="true" />
          </div>

          <ul className={styles.grid}>
            {rest.map((post, i) => (
              <Reveal as="li" key={post.slug} delay={(i % 3) * 90}>
                <article className={styles.card}>
                  <Link href={`/blog/${post.slug}`} className={styles.cardLink}>
                    <span className={styles.cardImg}>
                      <Image src={post.image.src} alt={post.image.alt} fill sizes="(max-width: 640px) 100vw, 380px" />
                      <span className={styles.cardCat}>{post.category}</span>
                    </span>
                    <span className={styles.cardBody}>
                      <span className={styles.meta}>
                        {formatDate(post.date)} · {post.readMinutes} min read
                      </span>
                      <span className={styles.cardTitle}>{post.title}</span>
                      <span className={styles.excerpt}>{post.excerpt}</span>
                      <span className={styles.readMore}>
                        Read article <ArrowRight size={16} aria-hidden="true" />
                      </span>
                    </span>
                  </Link>
                </article>
              </Reveal>
            ))}
          </ul>
        </section>

        <QuoteBand title="Have a print job in mind?" />
      </main>
      <Footer onHome={false} top="var(--beige)" />
    </>
  );
}
