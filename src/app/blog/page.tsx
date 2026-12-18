import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Reveal } from "@/components/ui/Reveal";
import { formatDate, posts } from "@/data/posts";
import styles from "./Blog.module.css";

export const metadata: Metadata = {
  title: "Blog — Printing Tips & Ideas",
  description:
    "Printing guides, paper and finishing tips, corporate gift ideas and design advice from Padaivetti Amman Printers, Erode.",
  alternates: { canonical: "/blog" },
  openGraph: { url: "/blog", title: "PAP Blog — Printing Tips & Ideas" },
};

export default function BlogPage() {
  const [featured] = posts;

  return (
    <>
      <Navbar onHome={false} current="blog" />
      <main id="main" className={styles.page}>
        <section className={styles.hero} aria-labelledby="blog-title">
          <svg className={styles.bands} viewBox="0 0 600 320" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
            <path d="M610 300 C510 150 300 30 -10 0" stroke="#D6B45C" strokeWidth="3" fill="none" />
            <path d="M610 270 C520 130 320 18 -10 -24" stroke="#1596B5" strokeWidth="12" fill="none" />
            <path d="M610 240 C530 112 338 8 -10 -46" stroke="#D10D25" strokeWidth="10" fill="none" />
          </svg>
          <div className="container">
            <p className="eyebrow">The PAP Blog</p>
            <h1 id="blog-title" className={styles.title}>
              Printing tips, ideas &amp; <span>inspiration.</span>
            </h1>
            <p className={styles.lead}>
              Practical guides on paper, finishing, diaries and corporate gifts — to help you plan prints that make your
              brand stand out.
            </p>
          </div>
        </section>

        <section className={`container ${styles.list}`} aria-label="Articles">
          {featured && (
            <Reveal as="article" className={styles.featured}>
              <Link href={`/blog/${featured.slug}`} className={styles.featuredLink}>
                <div className={styles.featuredImg}>
                  <Image src={featured.image.src} alt={featured.image.alt} fill sizes="(max-width: 860px) 100vw, 640px" />
                </div>
                <div className={styles.featuredBody}>
                  <span className={styles.badge}>{featured.category}</span>
                  <h2 className={styles.featuredTitle}>{featured.title}</h2>
                  <p className={styles.excerpt}>{featured.excerpt}</p>
                  <p className={styles.meta}>
                    {formatDate(featured.date)} · <Clock size={14} aria-hidden="true" /> {featured.readMinutes} min read
                  </p>
                  <span className={styles.readMore}>
                    Read article <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}

          <ul className={styles.grid}>
            {posts.map((post, i) => (
              <Reveal as="li" key={post.slug} delay={(i % 3) * 90} className={i === 0 ? styles.onlyMobile : undefined}>
                <article className={styles.card}>
                  <Link href={`/blog/${post.slug}`} className={styles.cardLink}>
                    <div className={styles.cardImg}>
                      <Image src={post.image.src} alt={post.image.alt} fill sizes="(max-width: 640px) 100vw, 380px" />
                      <span className={styles.badge}>{post.category}</span>
                    </div>
                    <div className={styles.cardBody}>
                      <p className={styles.meta}>
                        {formatDate(post.date)} · {post.readMinutes} min read
                      </p>
                      <h2 className={styles.cardTitle}>{post.title}</h2>
                      <p className={styles.excerpt}>{post.excerpt}</p>
                      <span className={styles.readMore}>
                        Read article <ArrowRight size={16} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </article>
              </Reveal>
            ))}
          </ul>
        </section>

        <section className={`container ${styles.cta}`}>
          <svg className={styles.ctaWave} viewBox="0 0 400 200" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
            <path d="M400 20 C300 70 220 150 160 200 L400 200Z" fill="#D6B45C" />
            <path d="M400 32 C306 80 228 156 172 200 L400 200Z" fill="#071C43" />
            <path d="M400 42 C312 88 236 160 184 200 L400 200Z" fill="#1596B5" />
            <path d="M400 70 C330 110 262 170 228 200 L400 200Z" fill="#D10D25" />
          </svg>
          <div className={styles.ctaText}>
            <p className={styles.ctaEyebrow}>Start an order</p>
            <h2>Have a print job in mind?</h2>
            <p>Share your requirement and we&rsquo;ll suggest the right paper, finish and price.</p>
          </div>
          <Link href="/quote" className="btn btn-primary">
            Get a Quote <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </section>
      </main>
      <Footer onHome={false} top="var(--beige)" />
    </>
  );
}
