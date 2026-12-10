"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { business, serviceOptions, workItems } from "@/data/site";
import { SELECT_SERVICE_EVENT } from "@/components/sections/EnquireLink";
import h from "./heroes.module.css";
import s from "./HeroSearch.module.css";

const chips: { label: string; service: (typeof serviceOptions)[number]; color: string }[] = [
  { label: "Visiting cards", service: "Visiting Cards", color: "#D10D25" },
  { label: "Undated diaries", service: "Undated Diaries (2027–2029)", color: "#071C43" },
  { label: "Corporate gifts", service: "Corporate Gifts (Diaries, Pens, Keychains)", color: "#D6B45C" },
  { label: "Brochures & flyers", service: "Pamphlets, Brochures & Flyers", color: "#1596B5" },
  { label: "Bill books", service: "Bill Books & Invoice Books", color: "#8A5A33" },
  { label: "Stickers", service: "Stickers", color: "#E85D75" },
  { label: "Temple festival prints", service: "Notice & Temple Festival Printing", color: "#F08A2A" },
];

const examples = ["Visiting cards for my clinic", "200 diaries with our logo", "Bill books for my shop", "Festival notices"];

/** Pick the closest service for what the visitor typed. */
function matchService(text: string): string {
  const t = text.toLowerCase();
  const rules: [RegExp, (typeof serviceOptions)[number]][] = [
    [/visit|business card|\bcards?\b/, "Visiting Cards"],
    [/diar/, "Undated Diaries (2027–2029)"],
    [/gift|pen|keychain|key chain/, "Corporate Gifts (Diaries, Pens, Keychains)"],
    [/brochure|pamphlet|flyer|leaflet|notice board/, "Pamphlets, Brochures & Flyers"],
    [/bill|invoice|receipt/, "Bill Books & Invoice Books"],
    [/letter|envelope/, "Letterheads & Envelopes"],
    [/sticker|label/, "Stickers"],
    [/temple|festival|notice|invitation/, "Notice & Temple Festival Printing"],
    [/vibhuti|vibuthi|vibothi|ash/, "Vibhuti Covers"],
    [/offset|digital|print/, "Offset & Digital Printing"],
  ];
  return rules.find(([re]) => re.test(t))?.[1] ?? "Other";
}

function goToOrder(service: string) {
  window.dispatchEvent(new CustomEvent<string>(SELECT_SERVICE_EVENT, { detail: service }));
  document.getElementById("order")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** 07 · "What would you like printed today?" — a search box that pre-fills the order form. */
export function HeroSearch({ id = "top" }: { id?: string }) {
  const [query, setQuery] = useState("");
  const [hint, setHint] = useState(0);

  // rotate the placeholder examples
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setHint((i) => (i + 1) % examples.length), 2600);
    return () => window.clearInterval(t);
  }, []);

  const strip = workItems.slice(0, 5);

  return (
    <section className={`${h.hero} ${s.hero}`} id={id} aria-labelledby={`${id}-title`}>
      <div className={`container ${s.inner}`}>
        <p className={`${h.eyebrow} ${h.reveal}`}>
          {business.name} · {business.address.city} · Est. {business.established}
        </p>
        <h1 id={`${id}-title`} className={`${h.title} ${s.title} ${h.reveal}`}>
          What would you like <span className={s.grad}>printed today?</span>
        </h1>
        <p className={`${s.lead} ${h.reveal}`}>{business.promise} Pick a service and get a quote within a day.</p>

        <form
          className={`${s.search} ${h.reveal}`}
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            goToOrder(matchService(query));
          }}
        >
          <Search size={20} aria-hidden="true" className={s.icon} />
          <label htmlFor={`${id}-q`} className="sr-only">
            What would you like printed?
          </label>
          <input
            id={`${id}-q`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`e.g. ${examples[hint]}`}
            autoComplete="off"
          />
          <button type="submit" className="btn btn-primary">
            Get a Quote <ArrowRight size={18} aria-hidden="true" />
          </button>
        </form>

        <ul className={s.chips} aria-label="Popular services">
          {chips.map((c) => (
            <li key={c.label}>
              <a
                href="#order"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent<string>(SELECT_SERVICE_EVENT, { detail: c.service }));
                }}
                style={{ "--c": c.color } as React.CSSProperties}
              >
                <i aria-hidden="true" />
                {c.label}
              </a>
            </li>
          ))}
        </ul>

        <div className={s.strip} aria-hidden="true">
          {strip.map((w) => (
            <span key={w.id}>
              <Image src={w.photo.src} alt="" fill sizes="160px" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
