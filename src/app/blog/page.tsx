import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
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
  return (
    <>
      <Navbar onHome={false} current="blog" />
      <main id="main" className={styles.page}>
        <section className={`page-top container ${styles.head}`} aria-labelledby="blog-title">
          <p className="v3-eyebrow">The PAP Blog</p>
          <h1 id="blog-title" className={styles.title}>
            Printing tips &amp; ideas
          </h1>
          <p className={styles.lead}>
            Short, practical guides on paper, finishing, diaries and corporate gifts.
          </p>
        </section>

        <section className={`container ${styles.list}`} aria-label="Articles">
          <ol className={styles.rows}>
            {posts.map((post, i) => (
              <Reveal as="li" key={post.slug} delay={(i % 4) * 70}>
                <Link href={`/blog/${post.slug}`} className={styles.row}>
                  <span className={styles.thumb}>
                    <Image src={post.image.src} alt={post.image.alt} fill sizes="(max-width: 700px) 100vw, 280px" />
                  </span>
                  <span className={styles.body}>
                    <span className={styles.meta}>
                      <span className={styles.cat}>{post.category}</span>
                      {formatDate(post.date)} · <Clock size={13} aria-hidden="true" /> {post.readMinutes} min read
                    </span>
                    <span className={styles.rowTitle}>{post.title}</span>
                    <span className={styles.excerpt}>{post.excerpt}</span>
                  </span>
                  <span className={styles.go} aria-hidden="true">
                    <ArrowUpRight size={20} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ol>
        </section>

        <QuoteBand title="Have a print job in mind?" />
      </main>
      <Footer onHome={false} top="var(--beige)" />
    </>
  );
}
