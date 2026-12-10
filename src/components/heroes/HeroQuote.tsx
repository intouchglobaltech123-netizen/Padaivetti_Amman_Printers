"use client";

import { useState } from "react";
import { ArrowRight, Clock, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { business, serviceOptions, whatsappWith } from "@/data/site";
import { HeroFilm } from "./HeroFilm";
import h from "./heroes.module.css";
import s from "./HeroQuote.module.css";

/** 09 · Quick quote — film background, headline left, a 3-field quote card right that opens WhatsApp. */
export function HeroQuote({ id = "top" }: { id?: string }) {
  const [name, setName] = useState("");
  const [service, setService] = useState<string>(serviceOptions[1]);
  const [qty, setQty] = useState("");
  const [error, setError] = useState("");

  return (
    <section className={`${h.hero} ${s.hero}`} id={id} aria-labelledby={`${id}-title`}>
      <HeroFilm film="press" className={`${h.cover} ${s.film}`} />
      <span className={s.shade} aria-hidden="true" />

      <div className={`container ${s.inner}`}>
        <div className={`${s.copy} ${h.reveal}`}>
          <p className={`${h.eyebrow} ${s.eyebrow}`}>Quote in minutes · {business.address.city}</p>
          <h1 id={`${id}-title`} className={`${h.title} ${s.title}`}>
            Tell us what to print. <span>We&rsquo;ll do the rest.</span>
          </h1>
          <ul className={s.points}>
            <li>Proof before printing, always</li>
            <li>Offset &amp; digital, short or long runs</li>
            <li>Tamil, Telugu &amp; English spoken</li>
          </ul>
          <p className={s.meta}>
            <Clock size={16} aria-hidden="true" /> {business.hoursShort}
            <a href={`tel:${business.phoneE164}`}>
              <Phone size={16} aria-hidden="true" /> {business.phoneDisplay}
            </a>
          </p>
        </div>

        <form
          className={`${s.card} ${h.reveal}`}
          style={{ animationDelay: "0.15s" }}
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (name.trim().length < 2) {
              setError("Please enter your name.");
              return;
            }
            setError("");
            const lines = [
              `Hello ${business.name}, I would like a quote.`,
              `Name: ${name.trim()}`,
              `Service: ${service}`,
              qty.trim() ? `Quantity: ${qty.trim()}` : "",
            ].filter(Boolean);
            window.open(whatsappWith(lines.join("\n")), "_blank", "noopener,noreferrer");
          }}
        >
          <p className={s.cardTitle}>Get a quick quote</p>
          <p className={s.cardSub}>Three details and it opens WhatsApp with your message ready.</p>

          <label className={s.field}>
            <span>Your name</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              aria-invalid={Boolean(error) || undefined}
              aria-describedby={error ? `${id}-err` : undefined}
              placeholder="e.g. Priya"
            />
          </label>
          <label className={s.field}>
            <span>What do you need?</span>
            <select value={service} onChange={(e) => setService(e.target.value)}>
              {serviceOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <label className={s.field}>
            <span>Quantity (optional)</span>
            <input value={qty} onChange={(e) => setQty(e.target.value)} inputMode="numeric" placeholder="e.g. 500" />
          </label>
          {error && (
            <p className={s.error} id={`${id}-err`} role="alert">
              {error}
            </p>
          )}
          <button type="submit" className={`btn ${s.wa}`}>
            <WhatsAppIcon size={18} /> Send on WhatsApp
          </button>
          <a href="#order" className={s.full}>
            Prefer the full form? <ArrowRight size={14} aria-hidden="true" />
          </a>
        </form>
      </div>
    </section>
  );
}
