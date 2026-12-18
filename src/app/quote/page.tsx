import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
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
      <Navbar onHome={false} />
      <main id="main" className="pad-header">
        <Order />
      </main>
      <Footer onHome={false} top="var(--beige)" />
    </>
  );
}
