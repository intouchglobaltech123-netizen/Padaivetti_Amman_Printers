import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageHeader } from "@/components/layout/PageHeader";
import { About } from "@/components/sections/About";
import { QuoteBand } from "@/components/sections/QuoteBand";

export const metadata: Metadata = {
  title: "About",
  description: "About PA Printers (Padaivetti Amman Printers), an offset and digital printing company in Erode founded in 2025 by Hirishraj B.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About | PA Printers, Erode" },
};

export default function Page() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar onHome={false} current="about" />
      <main id="main">
        <PageHeader
          eyebrow="About us"
          crumb="About"
          title={<>The people behind <em>your prints.</em></>}
          lead="PA Printers is an offset and digital printing company in Erode, established in 2025 by Hirishraj B."
        />
        <About />
        <QuoteBand />
      </main>
      <Footer onHome={false} />
    </>
  );
}
