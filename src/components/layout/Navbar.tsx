"use client";

import { ArrowRight, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { business, links, navLinks } from "@/data/site";
import styles from "./Navbar.module.css";

type NavbarProps = {
  /** false on other pages (e.g. /blog): section links then point back to the home page */
  onHome?: boolean;
  /** highlights the Blog link */
  current?: "blog";
};

export function Navbar({ onHome = true, current }: NavbarProps) {
  const base = onHome ? "" : "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  // Elevated header once the page scrolls; navy header while it sits over a dark hero
  const [onDark, setOnDark] = useState(false);
  // a hero that runs behind the header asks for a see-through header
  const [clear, setClear] = useState(false);
  // a light hero can ask the header to take on its own paper colour
  const [tint, setTint] = useState<string | null>(null);
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      // use the hero that is actually on screen (a hidden copy can exist while the page streams in)
      let dark = false;
      let see = false;
      let paper: string | null = null;
      if (onHome) {
        document.querySelectorAll<HTMLElement>("[data-header-tint]").forEach((hero) => {
          const r = hero.getBoundingClientRect();
          if (r.height > 0 && r.bottom > 72) paper = hero.dataset.headerTint || null;
        });
        document.querySelectorAll<HTMLElement>("[data-header-dark]").forEach((hero) => {
          const r = hero.getBoundingClientRect();
          if (r.height > 0 && r.bottom > 72) dark = true;
        });
        document.querySelectorAll<HTMLElement>("[data-header-clear]").forEach((hero) => {
          const r = hero.getBoundingClientRect();
          if (r.height > 0 && r.top <= 1 && r.bottom > 72) see = true;
        });
      }
      setOnDark(dark);
      setClear(see);
      setTint(paper);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // the hero may appear after the loading screen: check again when the page changes
    const watch = new MutationObserver(onScroll);
    watch.observe(document.body, { childList: true, subtree: true });
    const stopWatching = window.setTimeout(() => watch.disconnect(), 30000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      watch.disconnect();
      window.clearTimeout(stopWatching);
    };
  }, [onHome]);

  // Scroll-spy: highlight the section currently in view
  useEffect(() => {
    if (!onHome) return;
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio);
          else visible.delete(entry.target.id);
        });
        let best = "";
        let bestRatio = 0;
        visible.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            best = id;
            bestRatio = ratio;
          }
        });
        setActive(best);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [onHome]);

  // Mobile panel: close on Escape, on resize to desktop; lock page scroll while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 961px)");
    const onChange = () => desktop.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onChange);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onChange);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${open ? styles.isOpen : ""} ${
        onDark ? styles.onDark : ""
      } ${clear && !open ? styles.onClear : ""}`}
      style={tint && !open ? { background: tint, boxShadow: "none" } : undefined}
    >
      <div className={styles.bar}>
        <Link href={onHome ? "#top" : "/"} className={styles.brand} aria-label={`${business.name} — back to top`} onClick={close}>
          <Logo decorative />
          <span className={styles.wordmark}>
            <span className={styles.wordName}>PA Printers</span>
            <span className={styles.wordTag}>Offset &amp; Digital Printing</span>
          </span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary">
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <Link
                  href={`${base}#${link.id}`}
                  className={`${styles.navLink} ${active === link.id ? styles.active : ""}`}
                  aria-current={active === link.id ? "true" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/blog"
                className={`${styles.navLink} ${current === "blog" ? styles.active : ""}`}
                aria-current={current === "blog" ? "page" : undefined}
              >
                Blog
              </Link>
            </li>
          </ul>
        </nav>

        <div className={styles.cta}>
          <Link href={`${base}#order`} className={`btn btn-primary btn-sm ${styles.quote}`}>
            Get a Quote <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <a href={links.tel} className={styles.callBtn} aria-label={`Call ${business.phoneDisplay}`}>
            <Phone size={18} aria-hidden="true" />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <Menu className={styles.iconMenu} size={24} aria-hidden="true" />
            <X className={styles.iconClose} size={24} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={panelRef}
        className={styles.panel}
        inert={!open}
      >
        <nav className="container" aria-label="Mobile">
          <ul className={styles.mobileList}>
            {navLinks.map((link, i) => (
              <li key={link.id} style={{ "--i": i } as React.CSSProperties}>
                <Link href={`${base}#${link.id}`} onClick={close} className={active === link.id ? styles.active : undefined}>
                  <span>{link.label}</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </li>
            ))}
            <li style={{ "--i": navLinks.length } as React.CSSProperties}>
              <Link href="/blog" onClick={close} className={current === "blog" ? styles.active : undefined}>
                <span>Blog</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </li>
          </ul>
          <div className={styles.mobileActions}>
            <Link href={`${base}#order`} className="btn btn-primary btn-block" onClick={close}>
              Get a Quote <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href={links.tel} className="btn btn-outline btn-block">
              <Phone size={18} aria-hidden="true" /> {business.phoneDisplay}
            </a>
          </div>
        </nav>
      </div>
      <button
        type="button"
        className={styles.scrim}
        aria-hidden="true"
        tabIndex={-1}
        onClick={close}
      />
    </header>
  );
}
