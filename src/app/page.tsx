import Image from "next/image";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { HeroTestimonialCard } from "@/components/HeroTestimonialCard";
import { JsonLd, getFaqSchema } from "@/components/JsonLd";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ShowcaseTabs } from "@/components/ShowcaseTabs";
import {
  BRANDS_CARRIED,
  FAQS,
  SHOP_INFO,
  buildWhatsAppEnquiryUrl,
  withBasePath,
} from "@/data/shopData";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function HomePage() {
  const heroWhatsAppHref = buildWhatsAppEnquiryUrl({
    fromSection: "Hero Section (Top Quick Enquiry)",
    enquiryType: "General Availability / Repair / Price Enquiry",
    itemOrModel: "New Phone / Secondhand Phone / Repair / Accessory",
    details: "Customer clicked WhatsApp icon from hero section.",
  });

  const mapWhatsAppHref = buildWhatsAppEnquiryUrl({
    fromSection: "Shop Location & Map Section",
    enquiryType: "Visit / Store Timing / Stock Enquiry",
    itemOrModel: "Galaxy Mobile Store — 3/510, Perumanallur-Kunnathur Rd",
    details: "Customer wants store directions or stock check before visiting.",
  });

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#060201] text-[#faf6f3]">
      <JsonLd data={getFaqSchema()} />

      {/* HERO SECTION — Fixed 100dvh Viewport on Desktop, Balanced 100dvh Fit on Mobile */}
      <section
        id="top"
        className="relative flex min-h-[100dvh] w-full items-stretch overflow-hidden bg-[radial-gradient(ellipse_95%_58%_at_50%_78%,#5c2308_0%,#341304_48%,#060201_86%)] lg:h-[100dvh] lg:min-h-[650px] lg:max-h-[940px] lg:bg-[radial-gradient(ellipse_78%_84%_at_65%_60%,#5c2308_0%,#341304_46%,#060201_84%)]"
      >
        {/* Top-Right 3D Translucent Glass Lightning Render */}
        <div
          aria-hidden="true"
          className="animate-hero-bolt pointer-events-none absolute -right-7 -top-3 z-20 w-24 rotate-[12deg] select-none opacity-80 drop-shadow-[0_0_24px_rgba(255,95,20,0.48)] sm:-right-12 sm:-top-6 sm:w-40 sm:opacity-100 md:w-48 lg:-right-8 lg:-top-4 lg:w-56"
        >
          <Image
            src={withBasePath("/images/lightning-3d.png")}
            alt=""
            width={494}
            height={788}
            priority
            className="h-auto w-full object-contain"
          />
        </div>

        {/* Bottom-Left 3D Translucent Glass Lightning Render (behind glass testimonial card) */}
        <div
          aria-hidden="true"
          className="animate-hero-bolt pointer-events-none absolute -left-14 -bottom-16 z-10 hidden w-44 -rotate-[12deg] select-none drop-shadow-[0_0_34px_rgba(255,95,20,0.48)] sm:block md:w-48 lg:-left-10 lg:-bottom-14 lg:w-56"
        >
          <Image
            src={withBasePath("/images/lightning-3d.png")}
            alt=""
            width={494}
            height={788}
            priority
            className="h-auto w-full object-contain"
          />
        </div>

        <div className="relative mx-auto flex w-full max-w-[1280px] flex-col justify-between px-5 pt-14 sm:px-8 sm:pt-12 md:px-10 lg:grid lg:grid-cols-12 lg:items-end lg:px-12 lg:pt-0">
          {/* LEFT COLUMN: Staggered Opening Animation + Clean Mobile Proportions */}
          <div className="relative z-20 flex flex-col justify-center pb-4 sm:pb-6 lg:col-span-6 lg:h-full lg:py-8">
            <div>
              <p
                style={{ animationDelay: "60ms" }}
                className="animate-hero-enter text-[16px] font-normal tracking-tight text-white/95 sm:text-[20px] lg:text-[22px]"
              >
                Welcome to{" "}
                <span className="font-normal text-[#c94c14]">Perumanallur</span>
              </p>

              <h1
                style={{ animationDelay: "140ms" }}
                className="animate-hero-enter mt-1 text-[38px] font-normal leading-[1.06] tracking-[-0.02em] text-white sm:mt-1.5 sm:text-[50px] lg:text-[60px] xl:text-[62px]"
              >
                {SHOP_INFO.name}
              </h1>

              <p
                style={{ animationDelay: "220ms" }}
                className="animate-hero-enter mt-2 max-w-[440px] text-[12.5px] font-normal leading-relaxed text-white/80 sm:mt-2.5 sm:text-[13.5px]"
              >
                New &amp; secondhand smartphones, 45-min screen &amp; IC repair,
                and genuine accessories at 3/510, Perumanallur-Kunnathur Rd.
              </p>

              {/* Primary CTA Pill + Outlined WhatsApp & Instagram Circle Buttons */}
              <div
                style={{ animationDelay: "300ms" }}
                className="animate-hero-enter mt-4 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-3"
              >
                <a
                  href="#showcase"
                  className="inline-flex items-center justify-center rounded-full bg-[#b84310] px-5 py-2.5 text-[13px] font-normal text-white transition-all hover:bg-[#cf4c12] active:scale-[0.98] sm:px-7 sm:text-[14px]"
                >
                  Check Stock &amp; Repair
                </a>
                <a
                  href={heroWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Enquire on WhatsApp (+91 74487 39202)"
                  title="WhatsApp Enquiry (+91 74487 39202)"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-transparent text-white transition-colors hover:border-[#d9581e] hover:bg-[#b84310]/20 sm:h-11 sm:w-11"
                >
                  <Mail className="h-4 w-4 stroke-[1.6] sm:h-4.5 sm:w-4.5" aria-hidden="true" />
                </a>
                <a
                  href={SHOP_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Galaxy Mobile on Instagram"
                  title="Instagram (@galaxy_mobile_perumanallur)"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-transparent text-white transition-colors hover:border-[#d9581e] hover:bg-[#b84310]/20 sm:h-11 sm:w-11"
                >
                  <InstagramIcon className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                </a>
              </div>

              {/* Thin Horizontal Divider Line */}
              <div
                style={{ animationDelay: "360ms" }}
                className="animate-hero-enter my-4 h-px w-full bg-white/18 sm:my-6 sm:max-w-[440px] xl:my-7"
              />

              {/* Frosted Glass 5-Star Google Review Card */}
              <div
                style={{ animationDelay: "420ms" }}
                className="animate-hero-enter"
              >
                <HeroTestimonialCard />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Rings (z-0) -> Brand Logos (z-10) -> Servicer Character ON TOP (z-30) */}
          <div className="relative mt-4 flex items-end justify-center sm:mt-6 lg:col-span-6 lg:mt-0 lg:h-full">
            <div className="animate-hero-character relative flex h-[390px] w-full max-w-[480px] items-end justify-center sm:h-[470px] sm:max-w-[560px] lg:h-[86dvh] lg:max-h-[690px] lg:max-w-[600px]">
              {/* Warm Ambient Radial Glow Behind Character */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[52%] top-[54%] z-0 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(217,88,30,0.34)_0%,rgba(120,42,10,0.16)_48%,transparent_72%)] sm:top-[56%] sm:h-[420px] sm:w-[420px]"
              />

              {/* Animated Concentric Orbital Rings (z-0) */}
              <div
                aria-hidden="true"
                className="animate-spin-slow pointer-events-none absolute left-[52%] top-[54%] z-0 h-[250px] w-[250px] rounded-full border border-dashed border-white/20 sm:top-[56%] sm:h-[310px] sm:w-[310px] lg:h-[330px] lg:w-[330px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[52%] top-[54%] z-0 h-[335px] w-[335px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/14 sm:top-[56%] sm:h-[420px] sm:w-[420px] lg:h-[450px] lg:w-[450px]"
              />
              <div
                aria-hidden="true"
                className="animate-spin-slow-reverse pointer-events-none absolute left-[52%] top-[54%] z-0 h-[415px] w-[415px] rounded-full border border-dashed border-white/12 sm:top-[56%] sm:h-[520px] sm:w-[520px] lg:h-[570px] lg:w-[570px]"
              />

              {/* 6 Animated Mobile Brand Logos at z-10 (Strictly BEHIND the z-30 Character) */}
              {/* 1. Apple */}
              <div
                title="Apple iPhone"
                className="animate-float-orbital pointer-events-none absolute left-[6%] top-[14%] z-10 flex h-10 w-10 -rotate-12 items-center justify-center rounded-xl border border-white/25 bg-black/75 shadow-[0_14px_28px_-6px_rgba(0,0,0,0.75)] backdrop-blur-md sm:left-[10%] sm:top-[16%] sm:h-13 sm:w-13 sm:rounded-2xl"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 fill-white sm:h-6 sm:w-6"
                  aria-label="Apple"
                >
                  <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                </svg>
              </div>

              {/* 2. Samsung */}
              <div
                title="Samsung"
                className="animate-float-orbital-delayed pointer-events-none absolute left-0 top-[35%] z-10 flex h-8 -rotate-12 items-center justify-center rounded-full border border-blue-300/35 bg-[#1428a0] px-2.5 shadow-[0_14px_28px_-6px_rgba(20,40,160,0.75)] sm:-left-1 sm:top-[39%] sm:h-11 sm:px-3.5"
              >
                <span className="text-[8px] font-bold tracking-[0.14em] text-white sm:text-[10px]">
                  SAMSUNG
                </span>
              </div>

              {/* 3. Vivo */}
              <div
                title="Vivo"
                className="animate-float-orbital pointer-events-none absolute bottom-[22%] left-[3%] z-10 flex h-8 rotate-6 items-center justify-center rounded-lg border border-sky-300/35 bg-[#007aff] px-2.5 shadow-[0_14px_28px_-6px_rgba(0,122,255,0.65)] sm:left-[2%] sm:h-11 sm:rounded-xl sm:px-3.5"
              >
                <span className="text-[11px] font-bold lowercase tracking-wide text-white sm:text-sm">
                  vivo
                </span>
              </div>

              {/* 4. OPPO */}
              <div
                title="OPPO"
                className="animate-float-orbital-delayed pointer-events-none absolute right-[6%] top-[14%] z-10 flex h-8 rotate-12 items-center justify-center rounded-lg border border-emerald-300/35 bg-[#047857] px-2.5 shadow-[0_14px_28px_-6px_rgba(4,120,87,0.65)] sm:right-[10%] sm:top-[16%] sm:h-11 sm:rounded-xl sm:px-3.5"
              >
                <span className="text-[11px] font-semibold lowercase tracking-wider text-white sm:text-sm">
                  oppo
                </span>
              </div>

              {/* 5. Xiaomi (mi) */}
              <div
                title="Xiaomi / Redmi"
                className="animate-float-orbital pointer-events-none absolute right-[2%] top-[40%] z-10 flex h-10 w-10 rotate-12 items-center justify-center rounded-xl border border-orange-200/40 bg-[#ff6900] shadow-[0_14px_28px_-6px_rgba(255,105,0,0.65)] sm:right-[2%] sm:top-[41%] sm:h-13 sm:w-13 sm:rounded-2xl"
              >
                <span className="text-sm font-bold lowercase tracking-tight text-white sm:text-base">
                  mi
                </span>
              </div>

              {/* 6. realme */}
              <div
                title="realme"
                className="animate-float-orbital-delayed pointer-events-none absolute bottom-[20%] right-[3%] z-10 flex h-8 -rotate-6 items-center justify-center rounded-lg border border-amber-200/40 bg-[#eab308] px-2.5 shadow-[0_14px_28px_-6px_rgba(234,179,8,0.55)] sm:right-[4%] sm:h-11 sm:rounded-xl sm:px-3.5"
              >
                <span className="text-[10px] font-bold lowercase tracking-wide text-[#140a05] sm:text-xs">
                  realme
                </span>
              </div>

              {/* Background-Removed 3D Mobile Servicer Cutout PNG — z-30 ON TOP of all rings & logos */}
              <div className="relative z-30 flex h-full w-full items-end justify-center">
                <Image
                  src={withBasePath("/images/mobile-servicer-cutout.png")}
                  alt="3D mobile servicer technician holding a glowing 5G smartphone at Galaxy Mobile Perumanallur"
                  width={944}
                  height={966}
                  priority
                  className="h-[96%] w-auto max-w-none object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.8)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="relative z-10 bg-[#060201]">
        {/* BIG, CLEAN & CLEAR SHOP LOCATION MAP RIGHT BELOW HERO */}
        <section
          id="visit"
          className="scroll-mt-6 mx-auto max-w-[1220px] px-4 pt-12 pb-6 sm:px-8 lg:px-10 lg:pt-14"
        >
          <ScrollReveal>
            <div className="overflow-hidden rounded-[22px] border border-white/15 bg-gradient-to-b from-[#1f0e06]/90 to-[#0e0502]/95 p-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] backdrop-blur-md sm:rounded-[26px] sm:p-7">
              {/* Clean Map Header Bar */}
              <div className="flex flex-col justify-between gap-4 pb-5 xl:flex-row xl:items-center">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#d9581e]">
                    Exact Shop Location
                  </p>
                  <h2 className="text-lg font-medium text-white sm:text-2xl">
                    {SHOP_INFO.name} &mdash; Perumanallur, Tiruppur
                  </h2>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-white/80 sm:text-[13px]">
                    <span className="inline-flex items-start gap-1.5 sm:items-center">
                      <MapPin
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d9581e] sm:mt-0"
                        aria-hidden="true"
                      />
                      <span>{SHOP_INFO.fullAddress}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-amber-300/90">
                      <Clock
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      {SHOP_INFO.hoursDisplay}
                    </span>
                  </div>
                </div>

                <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
                  <a
                    href={SHOP_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-medium text-[#140a05] transition-colors hover:bg-[#f0e6df]"
                  >
                    <Navigation
                      className="h-3.5 w-3.5 text-[#b84310]"
                      aria-hidden="true"
                    />
                    Google Maps
                  </a>
                  <a
                    href={SHOP_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-[#d9581e]"
                  >
                    <Phone
                      className="h-3.5 w-3.5 text-[#d9581e]"
                      aria-hidden="true"
                    />
                    {SHOP_INFO.phoneDisplay}
                  </a>
                  <a
                    href={mapWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#b84310] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#cf4c12]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    WhatsApp
                  </a>
                  <a
                    href={SHOP_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-[#d9581e]"
                  >
                    <InstagramIcon className="h-3.5 w-3.5 text-[#d9581e]" />
                    Instagram
                  </a>
                </div>
              </div>

              {/* Big Clean Embedded Interactive Map */}
              <div className="overflow-hidden rounded-[16px] border border-white/15 bg-[#120804] sm:rounded-[18px]">
                <iframe
                  title="Galaxy Mobile 3/510 Perumanallur-Kunnathur Rd Location Map"
                  src={SHOP_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[280px] w-full border-0 sm:h-[380px] lg:h-[440px]"
                />
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* PHONES (NEW & USED), REPAIRS, ACCESSORIES & EXCHANGE SECTION */}
        <section
          id="showcase"
          className="scroll-mt-6 mx-auto max-w-[1220px] px-4 py-12 sm:px-8 lg:px-10 lg:py-14"
        >
          <ScrollReveal>
            <div className="text-center">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#d9581e]">
                {SHOP_INFO.name} &bull; Perumanallur
              </p>
              <h2 className="mt-2 text-2xl font-medium tracking-tight text-white sm:text-3xl">
                Phones, Repairs &amp; Accessories
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-xs text-white/70 sm:text-sm">
                Tap any card or use the quick checker below to send a detailed
                WhatsApp availability enquiry straight to {SHOP_INFO.phoneDisplay}.
              </p>
            </div>

            <div className="mt-8">
              <ShowcaseTabs />
            </div>
          </ScrollReveal>

          {/* Clean Single-Line Authorized Brands Strip */}
          <ScrollReveal delayMs={100}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
              {BRANDS_CARRIED.map((brand) => (
                <span
                  key={brand}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-[11px] text-white/75"
                >
                  {brand}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* LOCAL OFFLINE STORE SEO GUIDE & QUICK FAQS */}
        <section className="mx-auto max-w-[1220px] px-4 pb-14 sm:px-8 lg:px-10">
          <ScrollReveal>
            <div className="grid gap-6 rounded-[24px] border border-white/10 bg-gradient-to-b from-[#170a04]/85 to-[#0b0402]/95 p-5 backdrop-blur-md sm:p-7 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-5">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#d9581e]">
                  Offline Mobile Showroom &amp; Repair Hub
                </p>
                <h2 className="text-xl font-medium text-white sm:text-2xl">
                  Trusted Mobile Shop in Perumanallur &amp; Tiruppur
                </h2>
                <p className="text-xs leading-relaxed text-white/75 sm:text-[13px]">
                  Visit{" "}
                  <strong className="font-medium text-white">
                    {SHOP_INFO.name}
                  </strong>{" "}
                  offline store at{" "}
                  <span className="text-white/90">{SHOP_INFO.fullAddress}</span>{" "}
                  for brand-new 5G smartphones, certified secondhand phones,
                  45-minute display &amp; battery replacement, genuine
                  accessories, and instant old phone exchange.
                </p>
                <div className="pt-1">
                  <p className="mb-2 text-[11px] font-medium text-white/60">
                    Serving Nearby Areas:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "Perumanallur",
                      "Tiruppur",
                      "Kunnathur Rd",
                      "Avinashi",
                      "Vanjipalayam",
                      "Nallur",
                      "Cheyur",
                      "Uthukuli",
                    ].map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] text-white/70"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="divide-y divide-white/10 lg:col-span-7">
                {FAQS.map((faq) => (
                  <details key={faq.question} className="group py-3 first:pt-0 last:pb-0">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xs font-medium text-white sm:text-sm">
                      <span>{faq.question}</span>
                      <span className="font-mono text-base text-[#d9581e] transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-2 text-xs leading-relaxed text-white/70">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>
      </main>

      {/* Clean Minimal Footer with Real Contact Details */}
      <footer className="relative z-10 border-t border-white/10 bg-[#060201] py-6 text-center text-[11px] text-white/55">
        <div className="mx-auto flex max-w-[1220px] flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-8 lg:px-10">
          <p>
            &copy; {new Date().getFullYear()} {SHOP_INFO.name} &bull;{" "}
            {SHOP_INFO.fullAddress}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-white/70">
            <a
              href={SHOP_INFO.phoneHref}
              className="transition-colors hover:text-[#d9581e]"
            >
              {SHOP_INFO.phoneDisplay}
            </a>
            <a
              href={heroWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#d9581e]"
            >
              WhatsApp
            </a>
            <a
              href={SHOP_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#d9581e]"
            >
              {SHOP_INFO.instagramHandle}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
