export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBasePath(path: string): string {
  return `${BASE_PATH}${path}`;
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://galaxymobileperumanallur.vercel.app";

export const SHOP_INFO = {
  name: "Galaxy Mobile",
  tagline: "All Mobile Phone Needs Under One Roof",
  shortLocation: "Perumanallur, Tiruppur",
  fullAddress:
    "3/510, Perumanallur-Kunnathur Rd, Perumanallur, Tamil Nadu 641666",
  streetAddress: "3/510, Perumanallur-Kunnathur Rd",
  locality: "Perumanallur",
  city: "Tiruppur",
  state: "Tamil Nadu",
  postalCode: "641666",
  country: "IN",
  landmark: "Perumanallur-Kunnathur Rd, Perumanallur",
  phoneDisplay: "+91 74487 39202",
  phoneHref: "tel:+917448739202",
  whatsappNumber: "917448739202",
  instagramUrl: "https://www.instagram.com/galaxy_mobile_perumanallur/",
  instagramHandle: "@galaxy_mobile_perumanallur",
  email: "hello@galaxymobilesperumanallur.in",
  hoursDisplay: "Mon – Sun: 9:30 AM – 9:30 PM",
  openHour: 9.5,
  closeHour: 21.5,
  geo: {
    latitude: 11.2096,
    longitude: 77.3596,
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Galaxy+mobile,+3%2F510,+Perumanallur-Kunnathur+Rd,+Perumanallur,+Tamil+Nadu+641666",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Galaxy+mobile,+3/510,+Perumanallur-Kunnathur+Rd,+Perumanallur,+Tamil+Nadu+641666&t=&z=16&ie=UTF8&iwloc=&output=embed",
  areaServed: [
    "Perumanallur",
    "Perumallure",
    "Tiruppur",
    "Tirupur",
    "Avinashi",
    "Kunnathur",
    "Vanjipalayam",
    "Nallur",
    "Cheyur",
    "Uthukuli",
    "Mangalam",
    "Palladam",
  ],
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SHOP_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface WhatsAppEnquiryParams {
  fromSection: string;
  enquiryType: string;
  itemOrModel: string;
  details?: string;
}

export function buildWhatsAppEnquiryUrl({
  fromSection,
  enquiryType,
  itemOrModel,
  details,
}: WhatsAppEnquiryParams): string {
  const lines = [
    "Hello Galaxy Mobile (3/510, Perumanallur-Kunnathur Rd)!",
    `From: Galaxy Mobile Website (${fromSection})`,
    `What / Type: ${enquiryType}`,
    `Model / Service: ${itemOrModel}`,
  ];
  if (details) {
    lines.push(`Details: ${details}`);
  }
  lines.push("Please confirm availability and today's store price.");
  return buildWhatsAppUrl(lines.join("\n"));
}

export interface MobileCatalogItem {
  id: string;
  name: string;
  brand: string;
  condition: "New 5G" | "Secondhand / Used";
  priceRange: string;
  paymentNote: string;
  highlights: string[];
  badge: string;
}

export const MOBILE_CATALOG: MobileCatalogItem[] = [
  {
    id: "iphone-16-series",
    name: "Apple iPhone 16 & 15 Series",
    brand: "Apple",
    condition: "New 5G",
    priceRange: "₹64,900 – ₹1,34,900",
    paymentNote: "Cash / UPI / Exchange",
    highlights: [
      "Sealed-Box Official India Warranty",
      "A18 / A17 Pro Silicon & 48MP Camera",
      "Instant Old Phone Trade-In Discount",
    ],
    badge: "Brand New",
  },
  {
    id: "samsung-galaxy-s25-a56",
    name: "Samsung Galaxy S25 & A56 5G",
    brand: "Samsung",
    condition: "New 5G",
    priceRange: "₹24,999 – ₹1,29,999",
    paymentNote: "Cash / UPI / Exchange",
    highlights: [
      "Super AMOLED 120Hz & Galaxy AI",
      "50MP–200MP OIS Pro Camera",
      "Free Tempered Glass & Back Cover",
    ],
    badge: "Best Seller",
  },
  {
    id: "vivo-oppo-5g-series",
    name: "Vivo V50 / X200 & OPPO Reno 13",
    brand: "Vivo & OPPO",
    condition: "New 5G",
    priceRange: "₹22,999 – ₹65,999",
    paymentNote: "Cash / UPI / Exchange",
    highlights: [
      "ZEISS & AI Portrait Studio Optics",
      "80W–90W Super-Fast Charging in Box",
      "Live Demo Units at Perumanallur Desk",
    ],
    badge: "Portrait 5G",
  },
  {
    id: "used-iphone-certified",
    name: "Used iPhone 13 / 14 / 15 Pro",
    brand: "Apple (Pre-Owned)",
    condition: "Secondhand / Used",
    priceRange: "₹28,500 – ₹58,000",
    paymentNote: "30-Day Store Warranty",
    highlights: [
      "85%+ Genuine Battery Health Verified",
      "Original Display & Face ID Tested",
      "Clean IMEI & Store Invoice Included",
    ],
    badge: "Secondhand",
  },
  {
    id: "used-samsung-vivo-oppo",
    name: "Used Samsung, Vivo & OPPO 5G",
    brand: "Multi-Brand Used",
    condition: "Secondhand / Used",
    priceRange: "₹9,500 – ₹34,000",
    paymentNote: "30-Day Store Warranty",
    highlights: [
      "32-Point Hardware & Camera Check",
      "Unopened Original Board Guarantee",
      "Charger & New Tempered Glass Included",
    ],
    badge: "Secondhand",
  },
  {
    id: "budget-used-4g-5g",
    name: "Budget Used & 4G Keypad Phones",
    brand: "Xiaomi / realme / Nokia",
    condition: "Secondhand / Used",
    priceRange: "₹1,299 – ₹12,999",
    paymentNote: "Cash / UPI Ready",
    highlights: [
      "Clean Condition Budget Smartphones",
      "New 4G VoLTE Keypad & Senior Phones",
      "Ready Stock for Daily & Work Use",
    ],
    badge: "Value Pick",
  },
];

export interface RepairService {
  id: string;
  title: string;
  turnaround: string;
  warranty: string;
  priceFrom: string;
  summary: string;
  details: string[];
}

export const REPAIR_SERVICES: RepairService[] = [
  {
    id: "display-replacement",
    title: "Original & OEM Display Replacement",
    turnaround: "45 – 60 mins",
    warranty: "Up to 6 Months",
    priceFrom: "₹1,499",
    summary:
      "Factory-calibrated AMOLED, OLED, and IPS display assemblies with True Tone & fingerprint sensor retention.",
    details: [
      "Cracked glass & dead touch restoration",
      "Green-line / black-screen panel swaps",
      "Free tempered glass after display repair",
    ],
  },
  {
    id: "battery-service",
    title: "High-Health Battery Replacement",
    turnaround: "30 mins",
    warranty: "6 Months",
    priceFrom: "₹899",
    summary:
      "Zero-cycle tested lithium cells for iPhone, Samsung, Vivo, OPPO & Xiaomi with thermal adhesive resealing.",
    details: [
      "Fixes sudden shutdowns & rapid drain",
      "Swollen battery safe removal & disposal",
      "Charging IC current health check included",
    ],
  },
  {
    id: "chip-level-motherboard",
    title: "Charging Port, Mic & IC Lab",
    turnaround: "40 mins – Same Day",
    warranty: "3 Months",
    priceFrom: "₹599",
    summary:
      "USB-C/Lightning sub-board swaps, speaker cleaning, water-damage board recovery, and microscope IC repair.",
    details: [
      "No-fix, no-fee transparent diagnostics",
      "Dead phone & bootloop data recovery",
      "Moisture corrosion ultrasonic cleaning",
    ],
  },
];

export interface AccessoryCategory {
  id: string;
  name: string;
  tagline: string;
  priceRange: string;
  items: string[];
  brands: string;
}

export const ACCESSORY_CATEGORIES: AccessoryCategory[] = [
  {
    id: "fast-charging",
    name: "GaN Chargers, Adapters & Cables",
    tagline: "Original PD, PPS, FlashCharge & SUPERVOOC power",
    priceRange: "₹249 – ₹3,999",
    items: [
      "20W / 35W / 65W / 80W Fast Adapters",
      "Original Apple, Samsung, Vivo & OPPO Cables",
      "10,000mAh & 20,000mAh PD Fast Power Banks",
    ],
    brands: "Apple • Samsung • Vivo • OPPO • Anker • Portronics",
  },
  {
    id: "screen-protection",
    name: "UV, Matte & Privacy Tempered Glass",
    tagline: "Zero-bubble precision installation at our desk",
    priceRange: "₹149 – ₹999",
    items: [
      "Curved-Edge UV Loca Tempered Glass",
      "Anti-Spy Privacy & Matte Gaming Glass",
      "Camera Lens Ring Protectors & Back Skins",
    ],
    brands: "Spigen • ESR • Ringke • Laser-Cut Film",
  },
  {
    id: "cases-audio",
    name: "Cases, Earbuds & Smartwatches",
    tagline: "Drop-tested armor covers & crystal-clear TWS audio",
    priceRange: "₹199 – ₹14,999",
    items: [
      "Clear Anti-Yellowing MagSafe & Silicone Cases",
      "ANC True Wireless Earbuds & Neckbands",
      "AMOLED Calling Smartwatches & Car Mounts",
    ],
    brands: "Spigen • Ringke • boAt • Noise • JBL • realme",
  },
];

export const BRANDS_CARRIED = [
  "Apple",
  "Samsung",
  "Vivo",
  "OPPO",
  "Xiaomi / Redmi",
  "realme",
  "Motorola",
  "Nothing",
  "iQOO",
  "Google Pixel",
  "Nokia",
];

export const LOCAL_TESTIMONIALS = [
  {
    name: "adil cholayil",
    rating: 5,
    area: "Tiruppur",
    service: "5★ Google Review • Phones, Accessories & Repair",
    quote:
      "Had a pleasant experience at Galaxy Mobile, Tirupur. They offer mobile phones, accessories and repair services in one place. Friendly approach and helpful service.",
  },
  {
    name: "ad games",
    rating: 5,
    area: "Perumanallur",
    service: "5★ Google Review • Display & Tempered Glass",
    quote:
      "நான் எனது மொபைல் போனின் டிஸ்ப்ளேவை மாற்றியபோது, இங்கே கிடைப்பதிலேயே மிகக் குறைந்த விலையாக எனக்குத் தோன்றியது; மேலும், டெம்பர்ட் கிளாஸையும் மாற்றிக் கொடுத்தார்கள்.",
  },
  {
    name: "jazeer",
    rating: 5,
    area: "Perumanallur",
    service: "5★ Google Review • Service & Best Price",
    quote: "Good service and best price.",
  },
];

export const FAQS = [
  {
    question:
      "Where is the best mobile shop in Perumanallur & Tiruppur near me?",
    answer:
      "Galaxy Mobile at 3/510, Perumanallur-Kunnathur Rd, Perumanallur, Tamil Nadu 641666 is a trusted offline mobile store serving Perumanallur, Tiruppur, Kunnathur, Avinashi, and Vanjipalayam for new 5G phones, certified secondhand phones, express repairs, and genuine accessories.",
  },
  {
    question: "Do you sell both new 5G phones and secondhand used phones?",
    answer:
      "Yes! At our Perumanallur offline showroom we stock brand-new sealed 5G smartphones from Apple, Samsung, Vivo, OPPO, Xiaomi, and realme alongside quality-checked secondhand / used phones with verified battery health, clean IMEI, and store warranty.",
  },
  {
    question: "How fast is smartphone display or battery replacement?",
    answer:
      "Most battery replacements take 30 minutes and original-grade display replacements finish within 45 to 60 minutes right at our Perumanallur repair desk while you wait, backed by up to 6 months warranty.",
  },
  {
    question: "What are Galaxy Mobile store timings and phone number?",
    answer:
      "Our Perumanallur-Kunnathur Rd store is open Monday to Sunday from 9:30 AM to 9:30 PM. Call or WhatsApp +91 74487 39202 anytime to check live phone stock, used mobile availability, or repair pricing.",
  },
];
