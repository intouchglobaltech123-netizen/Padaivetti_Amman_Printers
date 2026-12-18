import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { business, links } from "@/data/site";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { formatDate, getPost, posts } from "@/data/posts";
import styles from "../Blog.module.css";

const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", url: `/blog/${post.slug}`, title: post.title, description: post.excerpt, images: [post.image.src] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <Navbar onHome={false} current="blog" />
      <main id="main" className={styles.page}>
        <article className={styles.article}>
          <header className={styles.articleBand}>
            <div className={`container ${styles.articleHead}`}>
              <Link href="/blog" className={styles.back}>
                <ArrowLeft size={16} aria-hidden="true" /> All articles
              </Link>
              <span className={styles.badge}>{post.category}</span>
              <h1 className={styles.articleTitle}>{post.title}</h1>
              <p className={styles.articleExcerpt}>{post.excerpt}</p>
              <p className={styles.meta}>
                By {business.name} · {formatDate(post.date)} · <Clock size={14} aria-hidden="true" /> {post.readMinutes}{" "}
                min read
              </p>
            </div>
          </header>

          <div className={`container ${styles.cover}`}>
            <div className={styles.coverImg}>
              <Image src={post.image.src} alt={post.image.alt} fill sizes="(max-width: 1200px) 100vw, 1200px" />
            </div>
          </div>

          <div className={`container ${styles.layout}`}>
            <nav className={styles.toc} aria-label="On this page">
              <p className={styles.sideLabel}>On this page</p>
              <ol>
                {post.sections
                  .filter((sec) => sec.heading)
                  .map((sec) => (
                    <li key={sec.heading}>
                      <a href={`#${slugify(sec.heading!)}`}>{sec.heading}</a>
                    </li>
                  ))}
              </ol>
            </nav>

            <div className={styles.prose}>
              {post.sections.map((section, i) => (
                <section key={i} id={section.heading ? slugify(section.heading) : undefined}>
                  {section.heading && <h2>{section.heading}</h2>}
                  {section.paragraphs.map((p, j) => (
                    <p key={j} className={i === 0 && j === 0 ? styles.intro : undefined}>
                      {p}
                    </p>
                  ))}
                  {section.list && (
                    <ul>
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <aside className={styles.aside}>
              <div className={styles.quoteCard}>
                <p className={styles.sideLabel}>Need this printed?</p>
                <p className={styles.quoteTitle}>Get a quote for your order</p>
                <p className={styles.quoteText}>Share your size, paper and quantity — we&rsquo;ll suggest the best option.</p>
                <Link href="/quote" className="btn btn-primary btn-sm btn-block">
                  Get a Quote <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <div className={styles.quoteLinks}>
                  <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className={styles.qWa}>
                    <WhatsAppIcon size={17} aria-hidden="true" /> WhatsApp
                  </a>
                  <a href={links.tel} className={styles.qCall}>
                    <Phone size={16} aria-hidden="true" /> Call
                  </a>
                </div>
                <svg className={styles.quoteWave} viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 80 C90 20 200 6 300 30 L300 80Z" fill="#D6B45C" />
                  <path d="M0 80 C90 28 200 14 300 38 L300 80Z" fill="#071C43" />
                  <path d="M0 80 C90 34 200 22 300 46 L300 80Z" fill="#1596B5" />
                  <path d="M0 80 C90 46 200 36 300 58 L300 80Z" fill="#D10D25" />
                </svg>
              </div>
              <div className={styles.aboutCard}>
                <span className={styles.aboutLogo}>
                  <Logo decorative />
                </span>
                <p>
                  <strong>{business.name}</strong> — offset &amp; digital printing, diaries, corporate gifts and
                  stationery in Erode.
                </p>
              </div>
            </aside>
          </div>
        </article>

        <section className={`container ${styles.more}`} aria-labelledby="more-title">
          <h2 id="more-title">More articles</h2>
          <ul className={styles.moreList}>
            {more.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className={styles.mini}>
                  <span className={styles.miniImg}>
                    <Image src={p.image.src} alt={p.image.alt} fill sizes="120px" />
                  </span>
                  <span className={styles.miniBody}>
                    <span className={styles.miniCat}>{p.category}</span>
                    <span className={styles.miniTitle}>{p.title}</span>
                    <span className={styles.miniMeta}>
                      {formatDate(p.date)} · {p.readMinutes} min read
                    </span>
                  </span>
                  <ArrowRight className={styles.miniArrow} size={18} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer onHome={false} top="var(--beige)" />
    </>
  );
}
