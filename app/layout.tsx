import { Figtree, Space_Grotesk } from "next/font/google";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { services } from "@/lib/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const title = "Reversun | Software Company in Chennai, India";
const description =
  "Reversun is a software company in Chennai. We make PRESENZA, a 1-minute attendance app, and QuanBit for quantum computing, and build websites, apps and AI tools.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.reversun.com"),
  title: { default: title, template: "%s | Reversun" },
  description,
  creator: "Reversun",
  publisher: "Reversun",
  formatDetection: { email: false, address: false, telephone: false },
  icons: { icon: "/REVERSUN ICON.svg", apple: "/logo-icon.png" },
  openGraph: {
    title,
    description,
    url: "https://www.reversun.com",
    siteName: "Reversun",
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.reversun.com/#organization",
        "name": "Reversun",
        "legalName": "REVERSUN",
        "slogan": "Real problems. Simple software.",
        "url": "https://www.reversun.com",
        "logo": "https://www.reversun.com/REVERSUN%20LOGO.png",
        "email": "info@reversun.com",
        "foundingDate": "2026-09-14",
        "identifier": {
          "@type": "PropertyValue",
          "name": "Udyam Registration Number (MSME)",
          "value": "UDYAM-TN-02-0517264",
        },
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Chennai",
          "addressRegion": "Tamil Nadu",
          "postalCode": "600044",
          "addressCountry": "IN",
        },
        "areaServed": "IN",
        "knowsAbout": [
          "Web and mobile application development",
          "AI and workflow automation",
          "Cloud infrastructure",
          "Distributed systems design",
          "Quantum computing education",
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "sales",
          "email": "info@reversun.com",
          "url": "https://www.reversun.com/contact",
        },
        "foundingLocation": {
          "@type": "Country",
          "name": "India",
        },
        "description": description,
        "sameAs": [
          "https://github.com/reversuntechnologies",
        ],
        "makesOffer": services.map((service) => ({
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": service.name,
            "description": service.summary,
          },
        })),
      },
      {
        "@type": "WebSite",
        "@id": "https://www.reversun.com/#website",
        "url": "https://www.reversun.com",
        "name": "Reversun",
        "description": description,
        "publisher": { "@id": "https://www.reversun.com/#organization" },
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://www.reversun.com/#presenza",
        "name": "PRESENZA",
        "alternateName": "PRESENZA by Reversun",
        "url": "https://www.reversun.com/product/presenza",
        "applicationCategory": "EducationalApplication",
        "operatingSystem": "Android",
        "description": "Attendance app that marks a full class in about 1 minute using only phones.",
        "author": { "@id": "https://www.reversun.com/#organization" },
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://quanbit.tech/#software",
        "name": "QuanBit",
        "applicationCategory": "EducationalApplication",
        "operatingSystem": "Web",
        "url": "https://www.quanbit.tech",
        "subjectOf": "https://www.reversun.com/product/quanbit",
        "description": "Quantum computing learning platform with a circuit lab, 3D qubit view and AI tutor.",
        "author": { "@id": "https://www.reversun.com/#organization" },
      },
      {
        "@type": "VideoGame",
        "@id": "https://tokenbudget.reversun.com/#game",
        "name": "Token Budget",
        "applicationCategory": "GameApplication",
        "operatingSystem": "Any",
        "gamePlatform": "Web browser",
        "url": "https://tokenbudget.reversun.com/",
        "description": "Free online AI party game. Players write the shortest question that makes the AI say the answer.",
        "typicalAgeRange": "18-",
        "isAccessibleForFree": true,
        "publisher": { "@id": "https://www.reversun.com/#organization" },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${figtree.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a href="#content" className="skipLink">Skip to content</a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
