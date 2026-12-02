import {
  ACCESSORY_CATEGORIES,
  FAQS,
  LOCAL_TESTIMONIALS,
  MOBILE_CATALOG,
  REPAIR_SERVICES,
  SHOP_INFO,
  SITE_URL,
} from "@/data/shopData";

interface JsonLdProps {
  data: Record<string, unknown> | Record<string, unknown>[];
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["MobilePhoneStore", "ElectronicsStore", "LocalBusiness"],
    "@id": `${SITE_URL}/#store`,
    name: SHOP_INFO.name,
    alternateName: [
      "Galaxy Mobile Perumanallur",
      "Galaxy Mobile Tiruppur",
      "Best Mobile Shop in Perumanallur",
      "Best Mobile Shop in Tiruppur",
    ],
    description:
      "Offline mobile phone showroom and express repair shop at 3/510, Perumanallur-Kunnathur Rd, Perumanallur, Tiruppur, Tamil Nadu 641666 — new 5G & certified secondhand smartphones, 45-min display & battery repair, genuine accessories, and phone exchange.",
    url: SITE_URL,
    sameAs: [SHOP_INFO.instagramUrl],
    telephone: "+917448739202",
    email: SHOP_INFO.email,
    image: [
      `${SITE_URL}/images/showroom-perumanallur.jpg`,
      `${SITE_URL}/images/hero-mobiles.jpg`,
      `${SITE_URL}/images/repair-lab.jpg`,
    ],
    logo: `${SITE_URL}/images/galaxy-logo.png`,
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI, Debit Card, Credit Card, Phone Exchange",
    address: {
      "@type": "PostalAddress",
      streetAddress: SHOP_INFO.streetAddress,
      addressLocality: SHOP_INFO.locality,
      addressRegion: SHOP_INFO.state,
      postalCode: SHOP_INFO.postalCode,
      addressCountry: SHOP_INFO.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SHOP_INFO.geo.latitude,
      longitude: SHOP_INFO.geo.longitude,
    },
    hasMap: SHOP_INFO.mapsUrl,
    areaServed: SHOP_INFO.areaServed.map((place) => ({
      "@type": "Place",
      name: `${place}, Tiruppur, Tamil Nadu, India`,
    })),
    knowsAbout: [
      "New 5G Smartphones",
      "Secondhand Used Smartphones",
      "Mobile Screen Replacement",
      "Mobile Battery Replacement",
      "Chip-Level Motherboard Repair",
      "Mobile Accessories",
      "Old Phone Exchange",
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:30",
        closes: "21:30",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      bestRating: "5",
      worstRating: "1",
      ratingCount: String(LOCAL_TESTIMONIALS.length),
      reviewCount: String(LOCAL_TESTIMONIALS.length),
    },
    review: LOCAL_TESTIMONIALS.map((item) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: item.name,
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: String(item.rating),
        bestRating: "5",
        worstRating: "1",
      },
      reviewBody: item.quote,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "New & Secondhand Mobile Phones, Repairs & Accessories",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "New 5G & Secondhand Smartphones",
          itemListElement: MOBILE_CATALOG.map((phone) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: phone.name,
              brand: { "@type": "Brand", name: phone.brand },
              description: phone.highlights.join(", "),
            },
          })),
        },
        {
          "@type": "OfferCatalog",
          name: "Mobile Repair & Service Lab",
          itemListElement: REPAIR_SERVICES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.summary,
              areaServed: "Perumanallur, Tiruppur, Tamil Nadu",
            },
          })),
        },
        {
          "@type": "OfferCatalog",
          name: "Genuine Mobile Accessories",
          itemListElement: ACCESSORY_CATEGORIES.map((cat) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: cat.name,
              description: cat.tagline,
            },
          })),
        },
      ],
    },
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: `${SHOP_INFO.name} — Best Mobile Shop in Perumanallur, Tiruppur`,
    url: SITE_URL,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${SITE_URL}/#store`,
    },
  };
}

export function getFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}
