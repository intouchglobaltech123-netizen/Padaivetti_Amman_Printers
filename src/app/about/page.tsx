import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutStory } from "@/components/pages/AboutStory";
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
        <AboutStory />
        <QuoteBand />
      </main>
      <Footer onHome={false} top="var(--beige)" />
    </>
  );
}
