import type { Metadata } from "next";
import { SHOP_INFO, SITE_URL } from "@/data/shopData";

export const BASE_KEYWORDS = [
  "best mobile shop in Tiruppur",
  "best mobile shop in Tirupur",
  "best mobile shop in Perumanallur",
  "best mobile shop in Perumallure",
  "mobile shop near me",
  "mobile shop near me Perumanallur",
  "mobile shop near me Tiruppur",
  "Galaxy Mobile Perumanallur",
  "Galaxy Mobile Tiruppur",
  "Galaxy Mobile Kunnathur Road",
  "mobile shop in Perumanallur",
  "mobile shop in Tiruppur",
  "mobile showroom Perumanallur Tiruppur",
  "secondhand mobile shop in Tiruppur",
  "used mobile phones Perumanallur",
  "used iPhone shop Tiruppur",
  "mobile repair shop near me Tiruppur",
  "mobile service center Perumanallur Tiruppur",
  "iPhone display repair Tiruppur Perumanallur",
  "mobile battery replacement Perumanallur",
  "Samsung Vivo OPPO Apple shop Perumanallur",
  "mobile accessories shop near me Perumanallur",
  "old mobile exchange Perumanallur Tiruppur",
  "Kunnathur mobile shop",
  "Avinashi mobile shop",
  "Vanjipalayam mobile repair",
  "Nallur mobile store",
  "Tamil Nadu mobile store 641666",
];

interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = "/images/showroom-perumanallur.jpg",
}: PageSeoInput): Metadata {
  const canonicalUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const ogImageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return {
    title,
    description,
    keywords: [...BASE_KEYWORDS, ...keywords],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: `${SHOP_INFO.name} — ${SHOP_INFO.shortLocation}`,
      title,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${SHOP_INFO.name} — Best Mobile Shop in Perumanallur, Tiruppur, Tamil Nadu`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}
