import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WorkShowcase } from "@/components/pages/WorkShowcase";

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
        <WorkShowcase />
      </main>
      <Footer onHome={false} top="var(--beige)" />
    </>
  );
}
