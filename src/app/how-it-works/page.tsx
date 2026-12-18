import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageHeader } from "@/components/layout/PageHeader";
import { Process } from "@/components/sections/Process";
import { QuoteBand } from "@/components/sections/QuoteBand";

export const metadata: Metadata = {
  title: "How it works",
  description: "How ordering from PA Printers works: share your requirement, approve the design proof, we print and finish, and deliver on time.",
  alternates: { canonical: "/how-it-works" },
  openGraph: { url: "/how-it-works", title: "How it works | PA Printers, Erode" },
};

export default function Page() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar onHome={false} current="how-it-works" />
      <main id="main">
        <PageHeader
          eyebrow="How it works"
          crumb="How it works"
          title={<>Simple, clear and <em>on time.</em></>}
          lead="Share your idea, approve the proof, we print, and you collect or we deliver."
        />
        <Process />
        <QuoteBand title="Ready for step one?" />
      </main>
      <Footer onHome={false} />
    </>
  );
}
