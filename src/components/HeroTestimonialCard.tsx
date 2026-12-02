"use client";

import { useEffect, useState } from "react";
import { Star, User } from "lucide-react";
import { LOCAL_TESTIMONIALS } from "@/data/shopData";

export function HeroTestimonialCard() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = LOCAL_TESTIMONIALS[index];

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % LOCAL_TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative z-20 w-full rounded-[20px] border border-white/25 bg-gradient-to-br from-white/[0.14] via-[#5c2a12]/25 to-white/[0.04] p-4 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:max-w-[360px] sm:rounded-[22px] sm:p-6"
    >
      {/* Top Row: Solid White Quote Glyph + 5-Star Rating + Review Dots */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <svg
            aria-hidden="true"
            viewBox="0 0 36 26"
            className="h-4 w-5.5 fill-white/95 sm:h-4.5 sm:w-6"
          >
            <path d="M14.2 0C6.4 2.1 1.6 8.3 1.6 15.8c0 5.6 3.7 9.6 8.5 9.6 4.1 0 7.1-3 7.1-6.9 0-3.8-2.8-6.6-6.5-6.6-.9 0-1.9.2-2.7.5.7-4 3.4-7.4 7.7-9.2L14.2 0zm19.6 0C26 2.1 21.2 8.3 21.2 15.8c0 5.6 3.7 9.6 8.5 9.6 4.1 0 7.1-3 7.1-6.9 0-3.8-2.8-6.6-6.5-6.6-.9 0-1.9.2-2.7.5.7-4 3.4-7.4 7.7-9.2L33.8 0z" />
          </svg>
          <div
            className="flex items-center gap-0.5"
            aria-label={`${current.rating} out of 5 stars`}
          >
            {Array.from({ length: current.rating }).map((_, idx) => (
              <Star
                key={idx}
                className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                aria-hidden="true"
              />
            ))}
          </div>
        </div>

        <div
          className="flex items-center gap-1.5"
          role="tablist"
          aria-label="Customer reviews"
        >
          {LOCAL_TESTIMONIALS.map((item, idx) => (
            <button
              key={item.name}
              type="button"
              role="tab"
              aria-selected={idx === index}
              aria-label={`Show review by ${item.name}`}
              onClick={() => setIndex(idx)}
              className={`h-1.5 rounded-full transition-all ${
                idx === index
                  ? "w-4 bg-[#d9581e]"
                  : "w-1.5 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Review Quote */}
      <p className="mt-2.5 min-h-[48px] text-[12px] leading-[1.48] text-white/90 sm:mt-3 sm:min-h-[58px] sm:leading-[1.52]">
        {current.quote}
      </p>

      {/* Author Row: Empty/Neutral User Demo Placeholder Circle + Name + Related Description */}
      <div className="mt-3 flex items-center gap-3 sm:mt-4">
        <div
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/[0.08] text-white/60 sm:h-10 sm:w-10"
        >
          <User className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold leading-tight text-white">
            {current.name}
          </p>
          <p className="mt-0.5 truncate text-[11px] text-white/65">
            {current.service}
          </p>
        </div>
      </div>
    </div>
  );
}
