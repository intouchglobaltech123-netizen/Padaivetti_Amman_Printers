import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageHeader } from "@/components/layout/PageHeader";
import { Contact } from "@/components/sections/Contact";
import { Order } from "@/components/sections/Order";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact PA Printers, Erode: call or WhatsApp +91 87540 89068, email, visit us at Shastri Nagar, or request a printing quote online.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact | PA Printers, Erode" },
};

export default function Page() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar onHome={false} current="contact" />
      <main id="main">
        <PageHeader
          eyebrow="Contact & quotes"
          crumb="Contact"
          title={<>Let’s print <em>something great.</em></>}
          lead="Call, WhatsApp or send the form. We reply with a price and delivery date, usually the same day."
        />
        <Order />
        <Contact />
      </main>
      <Footer onHome={false} />
    </>
  );
}
