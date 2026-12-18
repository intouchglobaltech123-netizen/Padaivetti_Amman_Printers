import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutHook } from "@/components/home/AboutHook";
import { ProcessHook } from "@/components/home/ProcessHook";
import { WorkHook } from "@/components/home/WorkHook";
import { HeroFilm } from "@/components/sections/HeroFilm";
import { QuoteBand } from "@/components/sections/QuoteBand";
import { Services } from "@/components/sections/Services";
import { business, links } from "@/data/site";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#business`,
  name: business.name,
  alternateName: business.legalName,
  foundingDate: String(business.established),
  openingHours: "Mo-Sa 09:00-19:00",
  description: business.description,
  slogan: business.tagline,
  url: siteUrl,
  telephone: business.phoneE164,
  email: business.email,
  founder: { "@type": "Person", name: business.proprietor },
  address: {
    "@type": "PostalAddress",
    streetAddress: `${business.address.line1}, ${business.address.line2}`,
    addressLocality: business.address.city,
    postalCode: business.address.postalCode,
    addressRegion: business.address.region,
    addressCountry: "IN",
  },
  hasMap: links.maps,
  taxID: business.gstin,
  areaServed: "Erode, Tamil Nadu",
  knowsAbout: ["Offset printing", "Digital printing", "Customized diaries", "Corporate gifts", "Stationery"],
};

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        {/* the home page is the hook: a taste of each page, each with a link to the full page */}
        <HeroFilm />
        <Services teaser />
        <WorkHook />
        <ProcessHook />
        <AboutHook />
        <QuoteBand />
      </main>
      <Footer top="var(--beige)" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
