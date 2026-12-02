import type { Metadata, Viewport } from "next";
import "./globals.css";
import {
  JsonLd,
  getLocalBusinessSchema,
  getWebsiteSchema,
} from "@/components/JsonLd";
import { BASE_KEYWORDS } from "@/lib/seo";
import { SHOP_INFO, SITE_URL } from "@/data/shopData";

export const viewport: Viewport = {
  themeColor: "#060201",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Galaxy Mobile Perumanallur | Best Mobile Shop in Tiruppur — New & Used Phones, Repair",
  description:
    "Looking for the best mobile shop in Tiruppur or Perumanallur? Visit Galaxy Mobile offline store at 3/510, Perumanallur-Kunnathur Rd, Tamil Nadu 641666 for new 5G & secondhand smartphones, 45-min screen & IC repair, genuine accessories & exchange.",
  keywords: BASE_KEYWORDS,
  authors: [{ name: SHOP_INFO.name }],
  creator: SHOP_INFO.name,
  publisher: SHOP_INFO.name,
  category: "Mobile Phone Shop",
  applicationName: `${SHOP_INFO.name} Perumanallur`,
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: `${SHOP_INFO.name} — Perumanallur, Tiruppur`,
    title:
      "Galaxy Mobile Perumanallur | Best Mobile Shop in Tiruppur — New & Used Phones, Repair",
    description:
      "Trusted offline mobile showroom near you at 3/510, Perumanallur-Kunnathur Rd, Perumanallur, Tiruppur 641666 — new 5G & secondhand phones, express display & IC repair, and accessories.",
    images: [
      {
        url: `${SITE_URL}/images/showroom-perumanallur.jpg`,
        width: 1200,
        height: 630,
        alt: "Galaxy Mobiles Smartphone Showroom & Service Hub in Perumanallur, Tiruppur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Galaxy Mobile — Perumanallur, Tiruppur | Complete Mobile Shop",
    description:
      "New & secondhand smartphones, 45-min screen & battery service, genuine accessories & exchange in Perumanallur, Tiruppur.",
    images: [`${SITE_URL}/images/showroom-perumanallur.jpg`],
  },
  other: {
    "geo.region": "IN-TN",
    "geo.placename": "Perumanallur, Tiruppur, Tamil Nadu",
    "geo.position": `${SHOP_INFO.geo.latitude};${SHOP_INFO.geo.longitude}`,
    ICBM: `${SHOP_INFO.geo.latitude}, ${SHOP_INFO.geo.longitude}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full bg-[#060201] text-[#faf6f3]"
      >
        <JsonLd data={[getLocalBusinessSchema(), getWebsiteSchema()]} />
        {children}
      </body>
    </html>
  );
}
