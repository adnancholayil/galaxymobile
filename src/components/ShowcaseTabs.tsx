"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Headphones,
  MessageCircle,
  RefreshCw,
  Send,
  Smartphone,
  Wrench,
} from "lucide-react";
import {
  ACCESSORY_CATEGORIES,
  MOBILE_CATALOG,
  REPAIR_SERVICES,
  buildWhatsAppEnquiryUrl,
} from "@/data/shopData";

const TABS = [
  { id: "phones", label: "New & Used Phones", icon: Smartphone },
  { id: "repairs", label: "Express Repair", icon: Wrench },
  { id: "accessories", label: "Accessories", icon: Headphones },
  { id: "exchange", label: "Exchange & Used", icon: RefreshCw },
] as const;

type TabId = (typeof TABS)[number]["id"];
type PhoneFilter = "All" | "New 5G" | "Secondhand / Used";

const ENQUIRY_TYPES = [
  "New 5G Phone Availability",
  "Secondhand / Used Phone Availability",
  "Mobile Repair Enquiry",
  "Accessory Stock Check",
  "Sell / Exchange Old Phone",
] as const;

export function ShowcaseTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("phones");
  const [phoneFilter, setPhoneFilter] = useState<PhoneFilter>("All");

  // Quick WhatsApp Custom Availability & Model Enquiry state
  const [customType, setCustomType] = useState<string>(ENQUIRY_TYPES[0]);
  const [customModel, setCustomModel] = useState("");
  const [customArea, setCustomArea] = useState("");

  const filteredPhones =
    phoneFilter === "All"
      ? MOBILE_CATALOG
      : MOBILE_CATALOG.filter((p) => p.condition === phoneFilter);

  const customWhatsAppHref = buildWhatsAppEnquiryUrl({
    fromSection: "Phones, Repairs & Accessories — Quick Availability Form",
    enquiryType: customType,
    itemOrModel: customModel.trim() || "Any available model / service",
    details: customArea.trim()
      ? `Customer Location / Note: ${customArea.trim()}`
      : "Customer Location: Perumanallur / Nearby",
  });

  return (
    <div>
      {/* Clean Minimal Pill Selector */}
      <div
        role="tablist"
        aria-label="Mobile shop services"
        className="mx-auto flex w-fit flex-wrap justify-center gap-1 rounded-full border border-white/15 bg-white/[0.03] p-1.5 backdrop-blur-md"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all sm:px-5 ${
                active
                  ? "bg-[#b84310] text-white shadow-[0_8px_20px_-6px_rgba(184,67,16,0.7)]"
                  : "text-white/70 hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="mt-7">
        {activeTab === "phones" && (
          <div>
            {/* Sub-filter: All | New 5G | Secondhand / Used */}
            <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
              {(["All", "New 5G", "Secondhand / Used"] as const).map(
                (filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setPhoneFilter(filter)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                      phoneFilter === filter
                        ? "border-[#d9581e] bg-[#b84310]/25 text-white"
                        : "border-white/12 bg-white/[0.02] text-white/65 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {filter === "All" ? "All Phones (New & Used)" : filter}
                  </button>
                )
              )}
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredPhones.map((phone) => (
                <div
                  key={phone.id}
                  className="flex flex-col justify-between rounded-[20px] border border-white/12 bg-gradient-to-b from-white/[0.06] to-white/[0.015] p-6 backdrop-blur-md transition-colors hover:border-[#b84310]/60"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium uppercase tracking-widest text-[#d9581e]">
                        {phone.brand}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[10px] ${
                          phone.condition === "Secondhand / Used"
                            ? "border-amber-400/35 bg-amber-400/10 text-amber-300"
                            : "border-white/12 bg-white/[0.05] text-white/80"
                        }`}
                      >
                        {phone.badge}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-base font-medium text-white">
                      {phone.name}
                    </h3>

                    <div className="mt-3 flex items-baseline justify-between rounded-xl border border-white/10 bg-black/30 px-3.5 py-2">
                      <span className="font-mono text-sm font-semibold text-white">
                        {phone.priceRange}
                      </span>
                      <span className="text-[11px] text-amber-400">
                        {phone.paymentNote}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-1.5 text-xs text-white/75">
                      {phone.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-[#d9581e]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={buildWhatsAppEnquiryUrl({
                      fromSection: `Phones, Repairs & Accessories → New & Used Phones (${phone.condition})`,
                      enquiryType: `${phone.condition} Availability & Price Check`,
                      itemOrModel: `${phone.name} (${phone.brand})`,
                      details: `Listed Price: ${phone.priceRange} | Note: ${phone.paymentNote}`,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[#b84310] hover:bg-[#b84310]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Check Availability on WhatsApp
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "repairs" && (
          <div className="grid gap-5 md:grid-cols-3">
            {REPAIR_SERVICES.map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-[20px] border border-white/12 bg-gradient-to-b from-white/[0.06] to-white/[0.015] p-6 backdrop-blur-md transition-colors hover:border-[#b84310]/60"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="inline-flex items-center gap-1 text-amber-400">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {service.turnaround}
                    </span>
                    <span className="font-semibold text-[#d9581e]">
                      From {service.priceFrom}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-base font-medium text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/75">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="font-mono text-[11px] text-white/60">
                    Warranty: {service.warranty}
                  </span>
                  <a
                    href={buildWhatsAppEnquiryUrl({
                      fromSection:
                        "Phones, Repairs & Accessories → Express Repair",
                      enquiryType: "Mobile Repair Booking / Quote",
                      itemOrModel: service.title,
                      details: `Turnaround: ${service.turnaround} | Starting: ${service.priceFrom} | Warranty: ${service.warranty}`,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#d9581e] hover:text-[#f06b2e]"
                  >
                    Book on WhatsApp →
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "accessories" && (
          <div className="grid gap-5 md:grid-cols-3">
            {ACCESSORY_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="flex flex-col justify-between rounded-[20px] border border-white/12 bg-gradient-to-b from-white/[0.06] to-white/[0.015] p-6 backdrop-blur-md transition-colors hover:border-[#b84310]/60"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-amber-400">
                      {cat.priceRange}
                    </span>
                    <Headphones
                      className="h-4 w-4 text-[#d9581e]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-2.5 text-base font-medium text-white">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-xs text-white/60">{cat.tagline}</p>
                  <ul className="mt-4 space-y-1.5 text-xs text-white/75">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0 text-[#d9581e]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildWhatsAppEnquiryUrl({
                    fromSection: "Phones, Repairs & Accessories → Accessories",
                    enquiryType: "Accessory Stock & Price Check",
                    itemOrModel: cat.name,
                    details: `Range: ${cat.priceRange} | Brands: ${cat.brands}`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[#b84310] hover:bg-[#b84310]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Check Stock on WhatsApp
                </a>
              </div>
            ))}
          </div>
        )}

        {activeTab === "exchange" && (
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                badge: "60-Sec Valuation",
                title: "Instant Old Phone Exchange",
                desc: "Trade in your working or cracked smartphone for instant top buyback value toward any brand-new 5G phone or certified secondhand model.",
                points: [
                  "Fair spot valuation in 1 minute",
                  "Apple, Samsung, Vivo, OPPO & all brands",
                  "Cash or direct upgrade discount",
                ],
              },
              {
                badge: "Quality Checked",
                title: "Certified Secondhand Phones",
                desc: "Every used smartphone goes through a 32-point hardware, display, camera, and battery-health inspection before hitting our display case.",
                points: [
                  "Original display & untouched motherboard",
                  "Clean IMEI verification & store bill",
                  "30-day Galaxy Mobile store warranty",
                ],
              },
              {
                badge: "Free With Upgrade",
                title: "Safe Backup & Data Transfer",
                desc: "Upgrading to a new or secondhand phone? Our technician moves all your WhatsApp chats, photos, and contacts safely before wiping your old device.",
                points: [
                  "Zero-loss WhatsApp & photo transfer",
                  "Factory reset & privacy wipe on old phone",
                  "Free tempered glass installation",
                ],
              },
            ].map((card) => (
              <div
                key={card.title}
                className="flex flex-col justify-between rounded-[20px] border border-white/12 bg-gradient-to-b from-white/[0.06] to-white/[0.015] p-6 backdrop-blur-md transition-colors hover:border-[#b84310]/60"
              >
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-widest text-[#d9581e]">
                    {card.badge}
                  </span>
                  <h3 className="mt-2 text-base font-medium text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/75">
                    {card.desc}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-white/80">
                    {card.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2">
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0 text-amber-400"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildWhatsAppEnquiryUrl({
                    fromSection:
                      "Phones, Repairs & Accessories → Exchange & Used",
                    enquiryType: card.title,
                    itemOrModel: card.title,
                    details: card.desc,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#b84310] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#cf4c12]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Enquire on WhatsApp
                </a>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Custom Model / Availability WhatsApp Enquiry Strip */}
      <div className="mt-9 rounded-[22px] border border-white/12 bg-gradient-to-r from-[#1c0c05]/90 via-[#130804]/90 to-[#0d0502]/95 p-5 backdrop-blur-md sm:p-6">
        <div className="mb-3 flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
          <p className="text-sm font-medium text-white">
            Check Specific Model or Repair Availability on WhatsApp
          </p>
          <span className="text-[11px] text-[#d9581e]">
            Sends direct enquiry to +91 74487 39202
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <label htmlFor="enquiry-type" className="sr-only">
              Enquiry Type
            </label>
            <select
              id="enquiry-type"
              value={customType}
              onChange={(e) => setCustomType(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#0a0402] px-3.5 py-2.5 text-xs text-white outline-none transition-colors focus:border-[#d9581e]"
            >
              {ENQUIRY_TYPES.map((type) => (
                <option key={type} value={type} className="bg-[#120804]">
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-4">
            <label htmlFor="enquiry-model" className="sr-only">
              Phone Model or Service Needed
            </label>
            <input
              id="enquiry-model"
              type="text"
              value={customModel}
              onChange={(e) => setCustomModel(e.target.value)}
              placeholder="Model / issue (e.g. Vivo V50, iPhone 14 display)"
              className="w-full rounded-xl border border-white/15 bg-[#0a0402] px-3.5 py-2.5 text-xs text-white placeholder:text-white/40 outline-none transition-colors focus:border-[#d9581e]"
            />
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="enquiry-area" className="sr-only">
              Your Area or Note
            </label>
            <input
              id="enquiry-area"
              type="text"
              value={customArea}
              onChange={(e) => setCustomArea(e.target.value)}
              placeholder="From area (e.g. Avinashi)"
              className="w-full rounded-xl border border-white/15 bg-[#0a0402] px-3.5 py-2.5 text-xs text-white placeholder:text-white/40 outline-none transition-colors focus:border-[#d9581e]"
            />
          </div>

          <div className="lg:col-span-2">
            <a
              href={customWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#b84310] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#cf4c12]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              Send WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
