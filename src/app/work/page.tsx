import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageHeader } from "@/components/layout/PageHeader";
import { QuoteBand } from "@/components/sections/QuoteBand";
import { Work } from "@/components/sections/Work";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Printed work by PA Printers, Erode: gift packaging, visiting cards, calendars, business cards and more.",
  alternates: { canonical: "/work" },
  openGraph: { url: "/work", title: "Our Work | PA Printers, Erode" },
};

export default function Page() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar onHome={false} current="work" />
      <main id="main">
        <PageHeader
          eyebrow="Selected work"
          crumb="Work"
          title={<>Work we are <em>proud of.</em></>}
          lead="Gift packaging, visiting cards, calendars and more, printed for businesses across Erode."
        />
        <Work />
        <QuoteBand title="Like what you see? Let’s print yours." />
      </main>
      <Footer onHome={false} />
    </>
  );
}
