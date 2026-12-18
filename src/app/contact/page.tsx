import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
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
      <Link href="/" className="back-home">
        <ArrowLeft size={16} aria-hidden="true" /> Home
      </Link>
      <main id="main" className="solo-page">
        <Contact />
      </main>
    </>
  );
}
