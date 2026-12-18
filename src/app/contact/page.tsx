import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact PA Printers, Erode: call or WhatsApp +91 87540 89068, email, or visit us at Shastri Nagar.",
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
      <main id="main" className="pad-header">
        <Contact />
      </main>
      <Footer onHome={false} top="var(--beige)" />
    </>
  );
}
