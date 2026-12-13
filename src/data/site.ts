/**
 * Single source of truth for business details, navigation and page content.
 * Edit this file to update text, contact details or photos across the site.
 *
 * Business details match paprinters.in exactly.
 */

export const business = {
  name: "PA Printers",
  legalName: "Padaivetti Amman Printers",
  shortName: "PA Printers",
  established: 2025,
  tagline: "Quality Printing, Delivered on Time",
  promise: "Quality printing, fast and friendly.",
  category: "Offset, Digital Printers",
  proprietor: "Hirishraj B",
  phoneDisplay: "+91 87540 89068",
  phoneE164: "+918754089068",
  whatsappNumber: "918754089068",
  email: "paprintersofficial@gmail.com",
  gstin: "33ABGFP8890E1ZY",
  hours: "Mon – Sat · 9:00 AM – 7:00 PM",
  hoursShort: "Mon–Sat, 9 AM – 7 PM",
  languages: "Tamil, Telugu & English",
  address: {
    line1: "No. 46C, Nehruji Street",
    line2: "Erodetaxina Office, Sastri Nagar",
    city: "Erode",
    postalCode: "638002",
    region: "Tamil Nadu",
    country: "India",
  },
  description:
    "PA Printers is an offset and digital printing press in Erode. From visiting cards and bill books to pamphlets, stickers, temple festival notices and vibhuti covers, we print for shops, businesses, temples and families — with care for quality and on-time delivery.",
  /** short line used in the footer and meta tags */
  summary:
    "Offset and digital printing in Erode — visiting cards, bill books, pamphlets, stickers, temple notices and more.",
} as const;

/** Address exactly as printed on paprinters.in */
export const fullAddress = `${business.address.line1}, ${business.address.line2}, ${business.address.city} - ${business.address.postalCode}`;

const mapsQuery = encodeURIComponent(
  `${business.name}, ${business.address.line1}, ${business.address.line2}, ${business.address.city} ${business.address.postalCode}`,
);

export const links = {
  tel: `tel:${business.phoneE164}`,
  mailto: `mailto:${business.email}?subject=${encodeURIComponent("Printing enquiry")}`,
  whatsapp: `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(
    "Hello, I would like to enquire about your printing services. Please share the details and prices.",
  )}`,
  maps: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
  mapsEmbed: `https://www.google.com/maps?q=${mapsQuery}&output=embed`,
};

export const whatsappWith = (message: string) =>
  `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const navLinks = [
  { id: "services", label: "Services" },
  { id: "products", label: "Products" },
  { id: "work", label: "Work" },
  { id: "how-it-works", label: "How it works" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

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
  { id: "visiting-cards", title: "Visiting Cards", description: "Business cards printed sharp and clean on quality card stock.", icon: "card", formValue: "Visiting Cards" },
  { id: "pamphlets", title: "Pamphlets, Brochures & Flyers", description: "Full-colour pamphlets, folded brochures and flyers to promote your business.", icon: "brochure", formValue: "Pamphlets, Brochures & Flyers" },
  { id: "bill-books", title: "Bill Books & Invoice Books", description: "Bill, invoice and receipt books with your business details and serial numbers.", icon: "billbook", formValue: "Bill Books & Invoice Books" },
  { id: "letterheads", title: "Letterheads & Envelopes", description: "Matching letterheads and envelopes for professional business correspondence.", icon: "letterhead", formValue: "Letterheads & Envelopes" },
  { id: "stickers", title: "Stickers", description: "Custom stickers and labels for products, packaging and branding.", icon: "sticker", formValue: "Stickers" },
  { id: "offset-digital", title: "Offset & Digital Printing", description: "Offset for bulk quantities at the best rate, digital for quick short runs.", icon: "printer", formValue: "Offset & Digital Printing" },
  { id: "notices", title: "Notice & Temple Festival Printing", description: "Notices, invitations and festival announcements for temples and functions.", icon: "festival", formValue: "Notice & Temple Festival Printing" },
  { id: "vibhuti-cover", title: "Vibhuti Cover", description: "Printed vibhuti (sacred ash) covers for temples and festivals, in bulk.", icon: "cover", formValue: "Vibhuti Cover" },
];

/* ── Products (exactly as listed on paprinters.in) ───────────── */
export type Product = { id: string; category: string; name: string; description: string; image: string };

const product = (category: string, name: string, description: string, id: string): Product => ({
  id,
  category,
  name,
  description,
  image: `/images/products/${id}.jpg`,
});

export const products: Product[] = [
  product("visiting-cards", "Single Side Visiting Cards", "Clean one-sided business cards with your name, logo and contact details.", "single-side-visiting-cards"),
  product("visiting-cards", "Double Side Visiting Cards", "Two-sided cards — use the back for your services, map or QR code.", "double-side-visiting-cards"),
  product("visiting-cards", "Laminated Visiting Cards", "Matte or gloss lamination for a premium feel and longer life.", "laminated-visiting-cards"),
  product("pamphlets", "Pamphlets & Handbills", "Low-cost pamphlets for shop openings, offers and door-to-door distribution.", "pamphlets-and-handbills"),
  product("pamphlets", "3 in 1 Gift Set : Notebook | Pen | Keychain | Box", "A notebook, pen and keychain presented together in a gift box — printed with your company name or logo. Ideal for corporate gifts, employee welcome kits, events and festive gifting.", "3-in-1-gift-set-notebook-pen-keychain-box"),
  product("pamphlets", "Flyers", "Bright, full-colour flyers for events, promotions and announcements.", "flyers"),
  product("bill-books", "Bill Books", "Bill books with your shop name, address and serial numbering.", "bill-books"),
  product("bill-books", "GST Invoice Books", "Invoice books with GSTIN and tax columns in duplicate or triplicate.", "gst-invoice-books"),
  product("bill-books", "Receipt Books", "Cash and payment receipt books on carbon or NCR paper.", "receipt-books"),
  product("letterheads", "Letterheads", "Company letterheads printed on quality bond paper.", "letterheads"),
  product("letterheads", "Printed Envelopes", "Envelopes in all standard sizes with your logo and address.", "printed-envelopes"),
  product("letterheads", "Letterhead & Envelope Set", "A matching set designed together for a consistent brand look.", "letterhead-and-envelope-set"),
  product("stickers", "Product Label Stickers", "Labels for bottles, jars, boxes and packets with your product details.", "product-label-stickers"),
  product("stickers", "Logo & Branding Stickers", "Logo stickers for packaging, bags, shop windows and vehicles.", "logo-and-branding-stickers"),
  product("stickers", "Custom Shape Stickers", "Stickers cut to any shape or size you need.", "custom-shape-stickers"),
  product("offset-digital", "Bulk Offset Printing", "High-volume offset printing at the best per-copy rate.", "bulk-offset-printing"),
  product("offset-digital", "Digital Printing", "Quick short-run digital printing — small quantities, fast turnaround.", "digital-printing"),
  product("offset-digital", "Multi-colour Printing", "Single, two-colour and full-colour printing jobs of every kind.", "multi-colour-printing"),
  product("notices", "Temple Festival Notices", "Festival notices with programme details, deity images and donor lists.", "temple-festival-notices"),
  product("notices", "Function & Event Notices", "Notices for functions, meetings and community events.", "function-and-event-notices"),
  product("notices", "Invitations", "Invitations for temple festivals, functions and ceremonies.", "invitations"),
  product("vibhuti-cover", "Printed Vibhuti Covers", "Vibhuti covers printed with the temple name and deity image.", "printed-vibhuti-covers"),
  product("vibhuti-cover", "Custom Size Vibhuti Covers", "Vibhuti covers made to your size, in bulk quantities.", "custom-size-vibhuti-covers"),
];

/** WhatsApp enquiry for one product — same wording as paprinters.in */
export const productEnquiry = (name: string) =>
  whatsappWith(`Hello, I would like to enquire about ${name}. Please share the price, available options and delivery time.`);

/** Pages of the animated 3D diary in the hero. */
export const diaryPages = [
  { title: "Offset & Digital Printing", text: "Precise colour, high-resolution output and consistent quality on every job.", icon: "printer", formValue: "Offset & Digital Printing" },
  { title: "Undated Diaries 2027–2029", text: "Custom-branded diaries that stay useful for three years.", icon: "diary", formValue: "Undated Diaries (2027–2029)" },
  { title: "Corporate Gifts", text: "Branded diaries, pens and keychains for gifting and events.", icon: "gift", formValue: "Corporate Gifts (Diaries, Pens, Keychains)" },
  { title: "Cards & Stationery", text: "Visiting cards, bill books, letterheads and stickers.", icon: "card", formValue: "Visiting Cards" },
] as const;

/** Options for the "Required Printing Service" field. */
export const serviceOptions = [
  "General enquiry",
  "Visiting Cards",
  "Pamphlets, Brochures & Flyers",
  "Bill Books & Invoice Books",
  "Letterheads & Envelopes",
  "Stickers",
  "Offset & Digital Printing",
  "Notice & Temple Festival Printing",
  "Vibhuti Cover",
  "Undated Diaries (2027–2029)",
  "Corporate Gifts (Diaries, Pens, Keychains)",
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
 * | "proof" | "film-scroll" | "scroll-photo" | "scroll-video" | "scroll-3d" | "scroll-diary"
 */
export const activeHero = "proof" as const;
