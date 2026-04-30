"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import {
  HERO_CARDS,
  HERO_CTA,
  HERO_SUBTITLE,
  HERO_TITLE_LINES,
} from "@/lib/site-content";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";

const AUTOPLAY_MS = 5000;

export function HeroSection() {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((i) => (i + 1) % HERO_CARDS.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, []);

  const total = HERO_CARDS.length;
  const progress = ((active + 1) / total) * 100;

  const goPrev = () => setActive((i) => (i - 1 + total) % total);
  const goNext = () => setActive((i) => (i + 1) % total);

  return (
    <section className="relative min-h-screen overflow-hidden flex items-center pt-[140px] pb-16 md:pb-24 px-4 md:px-8">
      {/* Background photo with green overlay */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/assets/img/sections/home/1.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 cngc-hero-overlay" />
      </div>

      {/* Decorative dot pattern */}
      <Image
        src="/assets/svg/bg/dot-w.svg"
        alt=""
        width={118}
        height={118}
        className="absolute left-[37%] top-[25%] w-[118px] h-[118px] opacity-70 hidden md:block pointer-events-none"
        aria-hidden
      />

      <div className="relative w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: text + CTA */}
        <div className="lg:col-span-5 text-white">
          <p className="text-[#8cc74d] capitalize mb-2 text-[16px] font-normal leading-6">
            {HERO_SUBTITLE}
          </p>
          {/* Vertical green line ::before via wrapper with absolute child */}
          <div className="relative pl-6 mb-3">
            <span
              aria-hidden
              className="absolute left-0 top-0 w-[3px] h-full bg-[#8cc74d]"
            />
            <h1
              className="text-white/90 uppercase font-medium text-[28px] md:text-[32px] m-0 whitespace-pre-line"
              style={{ lineHeight: "normal" }}
            >
              {HERO_TITLE_LINES.join("\n")}
            </h1>
          </div>
          <button
            type="button"
            className="mt-4 inline-flex items-center gap-2 px-6 py-3 rounded-[24px] bg-[#007236]/30 hover:bg-[#007236]/50 border border-[#f1f2f2] text-white/90 text-[16px] font-normal capitalize transition-colors"
          >
            <span>{HERO_CTA}</span>
          </button>
        </div>

        {/* Right: card carousel */}
        <div className="lg:col-span-7 relative">
          <div
            ref={trackRef}
            className="overflow-hidden"
            aria-label="Service highlights"
          >
            <div
              className="flex gap-4 transition-transform duration-700 ease-out"
              style={{
                transform: `translateX(calc(-${active} * (240px + 1rem)))`,
              }}
            >
              {[...HERO_CARDS, ...HERO_CARDS].map((card, i) => (
                <div
                  key={i}
                  className={cn(
                    "shrink-0 relative w-[240px] md:w-[260px] aspect-[3/4] rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition-transform duration-500",
                    i % HERO_CARDS.length === active ? "scale-100" : "scale-[0.96]"
                  )}
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 80vw, 260px"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-4 pt-16">
                    <h3 className="text-white text-[15px] md:text-[16px] font-semibold uppercase tracking-wide leading-tight whitespace-pre-line">
                      {card.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls + progress */}
          <div className="mt-5 flex items-center gap-4">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous"
                className="w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#007236] flex items-center justify-center shadow-md transition-colors"
              >
                <ChevronLeftIcon className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next"
                className="w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#007236] flex items-center justify-center shadow-md transition-colors"
              >
                <ChevronRightIcon className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 h-[2px] bg-white/30 rounded-full overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
