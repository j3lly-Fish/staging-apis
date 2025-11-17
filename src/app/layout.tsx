import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://apisdatasystems.com"),
  title: "APIS Data Systems - From Raw to Reliable Data You Can Trust",
  description: "Enterprise data annotation platform for AI/ML teams. Transparent pricing, expert-curated datasets, and GDPR/PCI-DSS compliance. Transform messy data into meaningful intelligence.",
  keywords: ["data annotation", "AI", "ML", "machine learning", "data labeling", "enterprise data", "MLOps", "data intelligence"],
  authors: [{ name: "APIS Data Systems" }],
  openGraph: {
    title: "APIS Data Systems - From Raw to Reliable Data You Can Trust",
    description: "Enterprise data annotation platform for AI/ML teams. Transparent pricing, expert-curated datasets, and GDPR/PCI-DSS compliance.",
    type: "website",
    url: "https://apisdatasystems.com",
    siteName: "APIS Data Systems",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "APIS Data Systems - From Raw to Reliable",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "APIS Data Systems - From Raw to Reliable Data You Can Trust",
    description: "Enterprise data annotation platform for AI/ML teams. Transparent pricing, expert-curated datasets, and GDPR/PCI-DSS compliance.",
    images: ["/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "APIS Data Systems",
  url: "https://apisdatasystems.com",
  logo: "https://apisdatasystems.com/logos/apis-logo.svg",
  description: "Sustainable, ethical, and transparent data-annotation enterprise for AI/ML teams",
  sameAs: [],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <head>
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}
