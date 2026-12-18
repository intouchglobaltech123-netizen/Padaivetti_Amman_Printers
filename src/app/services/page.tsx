import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageHeader } from "@/components/layout/PageHeader";
import { Diaries } from "@/components/sections/Diaries";
import { QuoteBand } from "@/components/sections/QuoteBand";
import { Services } from "@/components/sections/Services";

export const metadata: Metadata = {
  title: "Services",
  description: "Offset and digital printing services in Erode: visiting cards, bill books, letterheads, brochures, stickers, festival prints, covers and customised diaries.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: "Services | PA Printers, Erode" },
};

export default function Page() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar onHome={false} current="services" />
      <main id="main">
        <PageHeader
          eyebrow="What we print"
          crumb="Services"
          title={<>Everything your business needs <em>on paper.</em></>}
          lead="Visiting cards, bill books, letterheads, stickers, festival prints, covers and customised diaries, with precise colour and consistent quality."
        />
        <Services />
        <Diaries />
        <QuoteBand />
      </main>
      <Footer onHome={false} />
    </>
  );
}
