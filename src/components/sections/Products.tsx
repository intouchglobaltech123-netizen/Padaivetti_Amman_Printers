"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { links, productEnquiry, products, services, type Product } from "@/data/site";
import { SELECT_SERVICE_EVENT } from "./EnquireLink";
import styles from "./Products.module.css";

/** Fired by the service cards: show one category in the catalogue */
export const BROWSE_CATEGORY_EVENT = "pap:browse-category";

const categoryName = (id: string) => services.find((s) => s.id === id)?.title ?? "";

export function Products() {
  const [category, setCategory] = useState<string>("all");
  const [open, setOpen] = useState<Product | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const shown = useMemo(
    () => (category === "all" ? products : products.filter((p) => p.category === category)),
    [category],
  );

  // service cards → filter the catalogue
  useEffect(() => {
    const onBrowse = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (id) setCategory(id);
    };
    window.addEventListener(BROWSE_CATEGORY_EVENT, onBrowse);
    return () => window.removeEventListener(BROWSE_CATEGORY_EVENT, onBrowse);
  }, []);

  // details dialog
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const sendEnquiry = (p: Product) => {
    setOpen(null);
    window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: categoryName(p.category) }));
    document.getElementById("order")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="products" className={`section ${styles.products}`} aria-labelledby="products-title">
      <div className="container">
        <SectionHeading
          eyebrow="Browse & enquire"
          title="Our Products"
          titleId="products-title"
          lead="Offset and digital printing for shops, businesses, temples and events. Enquire on WhatsApp for prices, paper options and delivery time."
          action={
            <a href={links.whatsapp} className={`btn ${styles.waBtn}`} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} /> Enquire on WhatsApp
            </a>
          }
        />

        <div className={styles.filters} role="toolbar" aria-label="Filter products by category">
          {[{ id: "all", title: "All" }, ...services].map((c) => (
            <button
              key={c.id}
              type="button"
              className={styles.chip}
              aria-pressed={category === c.id}
              onClick={() => setCategory(c.id)}
            >
              {c.title}
            </button>
          ))}
        </div>

        <p className={styles.count} aria-live="polite">
          Showing {shown.length} {shown.length === 1 ? "product" : "products"}
        </p>

        <ul className={styles.grid}>
          {shown.map((p) => (
            <li key={p.id} className={styles.card}>
              <button type="button" className={styles.photo} onClick={() => setOpen(p)}>
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={styles.img}
                />
                <span className={styles.view}>View details</span>
              </button>
              <div className={styles.body}>
                <p className={styles.cat}>{categoryName(p.category)}</p>
                <h3 className={styles.name}>{p.name}</h3>
                <p className={styles.desc}>{p.description}</p>
                <div className={styles.actions}>
                  <a
                    href={productEnquiry(p.name)}
                    className={`btn btn-sm ${styles.waBtn}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon size={16} /> Enquire
                  </a>
                  <button type="button" className={`btn btn-sm btn-outline ${styles.more}`} onClick={() => setOpen(p)}>
                    Details
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        className={styles.dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(null);
        }}
        aria-labelledby="product-dialog-title"
      >
        {open && (
          <div className={styles.sheet}>
            <button type="button" className={styles.close} onClick={() => setOpen(null)} aria-label="Close">
              <X size={20} aria-hidden="true" />
            </button>
            <div className={styles.sheetPhoto}>
              <Image src={open.image} alt={open.name} fill sizes="(max-width: 760px) 100vw, 640px" className={styles.img} />
            </div>
            <div className={styles.sheetBody}>
              <p className={styles.cat}>{categoryName(open.category)}</p>
              <h3 id="product-dialog-title" className={styles.sheetTitle}>
                {open.name}
              </h3>
              <p className={styles.desc}>{open.description}</p>
              <div className={styles.actions}>
                <a href={productEnquiry(open.name)} className={`btn ${styles.waBtn}`} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={18} /> Enquire on WhatsApp
                </a>
                <button type="button" className="btn btn-outline" onClick={() => sendEnquiry(open)}>
                  Send an Enquiry <ArrowRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
