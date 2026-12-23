import type { Metadata, Viewport } from "next";
import { Geist_Mono, Hanken_Grotesk, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FloatingContact } from "@/components/layout/floating-contact";
import { site } from "@/data/portfolio";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: "%s | Abdulbasit",
  },
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: "Abdulbasit",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#F6F4EF",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Abdulbasit Abubakar",
  url: "https://www.abdulbasitabubakar.cv/",
  email: "mailto:abubakarabdulbasit81@gmail.com",
  jobTitle: [
    "Website Designer",
    "E-Commerce & Shopify Specialist",
    "Brand Designer",
    "Digital Marketer",
    "Executive CV & LinkedIn Strategist",
  ],
  sameAs: [
    "https://www.linkedin.com/in/abdulbasit-abubakar-32a1a33b7",
    "https://github.com/experthubagency",
    "https://x.com/abdulbasit_cro",
    "https://www.instagram.com/mystiqueabdulbasit",
    "https://www.tiktok.com/@brandcoree",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <FloatingContact/>
      </body>
    </html>
  );
}
