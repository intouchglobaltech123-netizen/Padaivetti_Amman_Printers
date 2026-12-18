import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Order } from "@/components/sections/Order";

export const metadata: Metadata = {
  title: "Get a Quote",
  description: "Request a printing quote from PA Printers, Erode. Tell us what you need and we reply with the best options, price and timeline.",
  alternates: { canonical: "/quote" },
  openGraph: { url: "/quote", title: "Get a Quote | PA Printers, Erode" },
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
        <Order />
      </main>
    </>
  );
}
