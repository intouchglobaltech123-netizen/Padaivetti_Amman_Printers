/**
 * Single source of truth for business details, navigation and page content.
 * Edit this file to update text, contact details or photos across the site.
 *
 * Contact details follow the printed PAP visiting card.
 */

export const business = {
  name: "PA Printers",
  legalName: "Padaivetti Amman Printers",
  shortName: "PA Printers",
  established: 2025,
  tagline: "Your ideas, perfectly printed.",
  promise: "Quality printing, fast and friendly.",
  category: "Offset & Digital Printing | Wholesale & Retail Stationery",
  proprietor: "Hirishraj B",
  phoneDisplay: "+91 87540 89068",
  phoneE164: "+918754089068",
  whatsappNumber: "918754089068",
  email: "padaivettiammanprinters2025@gmail.com",
  gstin: "33ABGFP8890E1ZY",
  hours: "Mon – Sat · 9:00 AM – 7:00 PM",
  hoursShort: "Mon–Sat, 9 AM – 7 PM",
  languages: "Tamil, Telugu & English",
  address: {
    line1: "No. 46C, Nehruji Street",
    line2: "Shastri Nagar",
    city: "Erode",
    postalCode: "638002",
    region: "Tamil Nadu",
    country: "India",
  },
  description:
    "PA Printers is a professional offset and digital printing company in Erode, established in 2025 — precise colour, high-resolution output and consistent quality across papers and finishes.",
} as const;

export const fullAddress = `${business.address.line1}, ${business.address.line2}, ${business.address.city} – ${business.address.postalCode}, ${business.address.region}, ${business.address.country}`;

const mapsQuery = encodeURIComponent(
  `${business.name}, ${business.address.line1}, ${business.address.line2}, ${business.address.city} ${business.address.postalCode}`,
);

export const links = {
  tel: `tel:${business.phoneE164}`,
  mailto: `mailto:${business.email}?subject=${encodeURIComponent("Printing enquiry")}`,
  whatsapp: `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(
    "Hello Padaivetti Amman Printers, I would like a quote for a printing order.",
  )}`,
  maps: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
  mapsEmbed: `https://www.google.com/maps?q=${mapsQuery}&output=embed`,
};

export const whatsappWith = (message: string) =>
  `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const navLinks = [
  { id: "home", label: "Home", href: "/" },
  { id: "work", label: "Work", href: "/work" },
  { id: "services", label: "Services", href: "/services" },
  { id: "how-it-works", label: "How it works", href: "/how-it-works" },
  { id: "about", label: "About", href: "/about" },
  { id: "contact", label: "Contact", href: "/contact" },
] as const;

export type PageId = (typeof navLinks)[number]["id"] | "blog";

/** where every "Get a quote" button goes */
export const quoteHref = "/contact#order";

/**
 * Photography. Unsplash images are used as placeholders for real PAP work.
 * To use your own photos, drop them in /public/images and change `src`
 * to e.g. "/images/business-cards.jpg".
 */
const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1800&q=80`;

export const photos = {
  press: {
    src: unsplash("photo-1414357809080-e19d8f805245"),
    alt: "Heidelberg offset printing press in a print workshop",
  },
  diaries: {
    src: "/images/work-diaries.jpg",
    alt: "Stack of leather-bound customized diaries in assorted colours",
  },
  gift: {
    src: "/images/work-gifts.jpg",
    alt: "Black and white gift box tied with a ribbon",
  },
  businessCards: {
    src: "/images/work-cards.jpg",
    alt: "Stack of premium printed business cards",
  },
  brochure: {
    src: "/images/work-brochures.jpg",
    alt: "Folded printed brochure on a wooden table",
  },
  swatches: {
    src: "/images/work-offset.jpg",
    alt: "Colour swatch fan deck used for matching offset print colours",
  },
  stationery: {
    src: "/images/work-stationery.jpg",
    alt: "Printed postcard and envelope corporate stationery set",
  },
  /* Hero diary pages */
  bookPrinting: {
    src: "/images/book-printing.jpg",
    alt: "Offset printing press running a print job",
  },
  bookDiaries: {
    src: "/images/book-diaries.jpg",
    alt: "Personalized corporate diaries",
  },
  bookGifts: {
    src: "/images/book-gifts.jpg",
    alt: "Branded corporate gift box",
  },
  bookStationery: {
    src: "/images/book-stationery.jpg",
    alt: "Stationery and paper products",
  },
} as const;

export type ServiceIcon =
  | "printer"
  | "card"
  | "brochure"
  | "billbook"
  | "letterhead"
  | "sticker"
  | "festival"
  | "cover";

export const services: {
  id: string;
  title: string;
  description: string;
  icon: ServiceIcon;
  formValue: string;
}[] = [
  { id: "offset-digital", title: "Offset & Digital Printing", description: "Sharp, colour-accurate printing for short and long runs on a wide range of papers and finishes.", icon: "printer", formValue: "Offset & Digital Printing" },
  { id: "visiting-cards", title: "Visiting Cards", description: "Premium business cards with matte, gloss and special finishes that make a strong first impression.", icon: "card", formValue: "Visiting Cards" },
  { id: "brochures", title: "Pamphlets, Brochures & Flyers", description: "Eye-catching marketing prints for launches, offers and promotions.", icon: "brochure", formValue: "Pamphlets, Brochures & Flyers" },
  { id: "bill-books", title: "Bill Books & Invoice Books", description: "Numbered, carbonless bill and invoice books made for daily business use.", icon: "billbook", formValue: "Bill Books & Invoice Books" },
  { id: "letterheads", title: "Letterheads & Envelopes", description: "Professional business stationery that keeps your brand consistent.", icon: "letterhead", formValue: "Letterheads & Envelopes" },
  { id: "stickers", title: "Stickers", description: "Custom stickers and labels for products, packaging and branding.", icon: "sticker", formValue: "Stickers" },
  { id: "festival", title: "Notice & Temple Festival Printing", description: "Notices, invitations and festival prints, delivered on time for your event.", icon: "festival", formValue: "Notice & Temple Festival Printing" },
  { id: "vibhuti-cover", title: "Vibhuti Covers", description: "Printed vibhuti (sacred ash) covers for temples, functions and festivals.", icon: "cover", formValue: "Vibhuti Covers" },
];

/** Pages of the animated 3D diary in the hero. */
export const diaryPages = [
  { title: "Offset & Digital Printing", text: "Precise colour, high-resolution output and consistent quality on every job.", icon: "printer", formValue: "Offset & Digital Printing" },
  { title: "Undated Diaries 2027–2029", text: "Custom-branded diaries that stay useful for three years.", icon: "diary", formValue: "Undated Diaries (2027–2029)" },
  { title: "Corporate Gifts", text: "Branded diaries, pens and keychains for gifting and events.", icon: "gift", formValue: "Corporate Gifts (Diaries, Pens, Keychains)" },
  { title: "Cards & Stationery", text: "Visiting cards, bill books, letterheads and stickers.", icon: "card", formValue: "Visiting Cards" },
] as const;

/** Options for the "Required Printing Service" field. */
export const serviceOptions = [
  "Offset & Digital Printing",
  "Visiting Cards",
  "Pamphlets, Brochures & Flyers",
  "Bill Books & Invoice Books",
  "Letterheads & Envelopes",
  "Stickers",
  "Notice & Temple Festival Printing",
  "Vibhuti Covers",
  "Undated Diaries (2027–2029)",
  "Corporate Gifts (Diaries, Pens, Keychains)",
  "Other",
] as const;

export type WorkItem = {
  id: string;
  title: string;
  category: string;
  photo: { src: string; alt: string };
  layout: "feature" | "standard" | "wide";
};

export const workItems: WorkItem[] = [
  { id: "union-bank", title: "Union Bank Customer Gift Jars", category: "Gift Packaging & Labels", photo: { src: "/images/work-union-bank.jpg", alt: "Branded glass jar gift set with printed box sleeve and stickers for Union Bank of India, Erode" }, layout: "feature" },
  { id: "radiant", title: "Radiant Dental Clinic", category: "Visiting Card Design", photo: { src: "/images/work-radiant-card.jpg", alt: "Visiting card designed for Radiant Dental Clinic, Erode" }, layout: "standard" },
  { id: "dhanalakshmi", title: "Sri Dhanalakshmi Jewellery", category: "2027 Daily Calendar", photo: { src: "/images/work-dhanalakshmi-calendar.jpg", alt: "2027 daily sheet calendar with gold foil logo for Sri Dhanalakshmi Jewellery" }, layout: "standard" },
  { id: "gaming", title: "Saravanan.K", category: "QR Visiting Cards", photo: { src: "/images/work-gaming-cards.jpg", alt: "Rounded-corner visiting cards with QR code in a box" }, layout: "standard" },
  { id: "viji", title: "Viji Consultant", category: "Sapling Gift Boxes", photo: { src: "/images/work-viji-gift.jpg", alt: "Printed sapling gift box with thank-you tag for Viji Consultant" }, layout: "standard" },
  { id: "card-box", title: "Skandha Trading Consultancy", category: "Business Cards & Packing", photo: { src: "/images/work-card-box.jpg", alt: "Packed box of printed business cards for Skandha Trading Consultancy" }, layout: "wide" },
];

export const steps = [
  {
    number: "01",
    title: "Share Your Requirements",
    text: "Tell us the product, size, quantity and timeline — by call, WhatsApp or the enquiry form.",
  },
  {
    number: "02",
    title: "Approve the Design",
    text: "We prepare a proof for your review. Printing starts only after you approve every detail.",
  },
  {
    number: "03",
    title: "We Print Your Order",
    text: "Your job is printed offset or digitally, then finished and checked with care.",
  },
  {
    number: "04",
    title: "Ready for Delivery",
    text: "Neatly packed and ready on the agreed date for pickup or delivery.",
  },
] as const;

/* ── Hero ──────────────────────────────────────────────────── */

/** AI-generated films (Google Flow / Veo), muted loops in /public/images */
export const heroFilms = {
  press: {
    src: "/images/hero-press.mp4",
    poster: "/images/hero-press-poster.jpg",
    alt: "A printing press printing colourful sheets next to a navy diary and pen",
  },
  gift: {
    src: "/images/hero-gift.mp4",
    poster: "/images/hero-gift-poster.jpg",
    alt: "A corporate gift box with a navy diary, gold pens and a leather keychain",
  },
  cards: {
    src: "/images/hero-cards.mp4",
    poster: "/images/hero-cards-poster.jpg",
    alt: "Red and gold edged business cards fanning out on navy velvet",
  },
} as const;

export type HeroFilmId = keyof typeof heroFilms;

/** Short service names used by the hero designs */
export const serviceShortNames = [
  "Visiting Cards",
  "Brochures",
  "Bill Books",
  "Letterheads",
  "Undated Diaries",
  "Corporate Gifts",
  "Stickers",
  "Temple Festival Prints",
  "Vibhuti Covers",
  "Offset & Digital",
] as const;

/**
 * Which hero the home page shows. Compare them all at /heroes.
 * "cinema" | "bento" | "magazine" | "diagonal" | "marquee" | "orbit" | "desk" | "search" | "foil"
 * | "quote" | "deck" | "compare" | "stats" | "process" | "mosaic"
 * | "letterpress" | "roller" | "ink" | "halftone" | "flipboard" | "brochure"
 * | "gift" | "fold" | "roll" | "press" | "fly-through" | "turntable-3d" | "press-sheet" | "design-print" | "premium-photo" | "swatch" | "stamp" | "showroom" | "card-studio" | "proof" | "film-scroll" | "scroll-photo" | "scroll-video" | "scroll-3d" | "scroll-diary"
 */
export const activeHero = "film" as const;
