import { Splash } from "@/components/ui/Splash";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans, Gelasio } from "next/font/google";
import { business } from "@/data/site";
import "./globals.css";

/* the loading screen keeps its Gelasio wordmark */
const gelasio = Gelasio({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-gelasio",
  display: "swap",
});

/* headings: Bricolage Grotesque */
const heading = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const title = `${business.name} | Offset & Digital Printing in Erode — Est. ${business.established}`;
const description = `${business.description} ${business.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${business.name}`,
  },
  description,
  applicationName: business.name,
  keywords: [
    "printing press Erode",
    "offset printing Erode",
    "digital printing Erode",
    "business cards Erode",
    "customized diaries",
    "corporate gifts Erode",
    "wholesale stationery Erode",
    "PA Printers Erode",
    "Padaivetti Amman Printers",
    "visiting cards Erode",
    "bill book printing Erode",
    "undated diary 2027",
    "temple festival printing",
    "vibhuti cover printing",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: business.name,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#071C43",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${heading.variable} ${gelasio.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        {/* Lets CSS hide scroll-reveal content only when JavaScript can reveal it again. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <ScrollToTop />
        <Splash />
        {children}
      </body>
    </html>
  );
}
