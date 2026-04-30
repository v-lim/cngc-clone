"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  TIMELINE_KICKER,
  TIMELINE_MILESTONES,
  TIMELINE_TITLE,
} from "@/lib/site-content";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";

const VISIBLE = 3;

export function DevelopmentTimeline() {
  const [start, setStart] = useState(0);
  const total = TIMELINE_MILESTONES.length;
  const maxStart = Math.max(0, total - VISIBLE);

  const goPrev = () => setStart((s) => Math.max(0, s - 1));
  const goNext = () => setStart((s) => Math.min(maxStart, s + 1));

  return (
    <section className="relative px-3 md:px-8 py-12 md:py-20 overflow-hidden bg-[#f5f7fa]">
      <div className="relative max-w-[1440px] mx-auto">
        {/* Heading */}
        <div className="border-l-[3px] border-[#007236] pl-5 mb-12 md:mb-14">
          <p className="text-[14px] md:text-[16px] font-medium text-[#212121] tracking-wide uppercase mb-2">
            {TIMELINE_KICKER}
          </p>
          <h2 className="text-[28px] md:text-[32px] font-medium text-[#007236] leading-tight">
            {TIMELINE_TITLE}
          </h2>
        </div>

        {/* Decorative wave bg */}
        <div
          className="absolute inset-x-0 top-1/2 h-[1px] -z-0 pointer-events-none"
          aria-hidden
        />

        {/* Timeline track */}
        <div className="relative pt-8 pb-16 px-12 md:px-16">
          {/* Dashed S-curve */}
          <svg
            viewBox="0 0 1200 320"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden
          >
            <path
              d="M 20 180 C 200 60, 400 320, 600 180 S 1000 60, 1180 180"
              fill="none"
              stroke="#1a1a1a"
              strokeDasharray="6 8"
              strokeWidth="2"
              opacity="0.55"
            />
          </svg>

          {/* Year circles — alternating ring colors and Y offsets */}
          <div className="relative grid grid-cols-3 gap-6 md:gap-12 items-center">
            {TIMELINE_MILESTONES.slice(start, start + VISIBLE).map(
              (m, idx) => {
                // Position globally to maintain alternating S-curve regardless of slice
                const globalIdx = start + idx;
                const offsetY = globalIdx % 2 === 1 ? "translate-y-12 md:translate-y-16" : "";
                // Alternating gradient rings: blue↔green
                const ringClass =
                  globalIdx % 2 === 0
                    ? "bg-gradient-to-br from-[#0E134B] via-[#1d75bd] to-[#007a42]"
                    : "bg-gradient-to-br from-[#88D931] via-[#88D931] to-[#007a42]";
                return (
                  <div
                    key={m.year}
                    className={cn("flex flex-col items-center", offsetY)}
                  >
                    <div className={cn("relative rounded-full p-[5px]", ringClass)}>
                      <div className="relative w-[170px] h-[170px] md:w-[210px] md:h-[210px] rounded-full overflow-hidden bg-white shadow-[0_8px_28px_rgba(0,0,0,0.12)]">
                        <Image
                          src={m.image}
                          alt={`Milestone ${m.year}`}
                          fill
                          sizes="210px"
                          className="object-cover"
                        />
                      </div>
                    </div>
                    <span className="mt-4 text-[18px] md:text-[20px] font-semibold text-[#212121]">
                      {m.year}
                    </span>
                  </div>
                );
              }
            )}
          </div>

          {/* Prev/Next */}
          <button
            type="button"
            onClick={goPrev}
            disabled={start === 0}
            aria-label="Previous milestone"
            className="absolute left-0 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#007236] text-white flex items-center justify-center shadow-md hover:bg-[#005a2a] disabled:opacity-40 transition-colors"
          >
            <ChevronLeftIcon className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={start === maxStart}
            aria-label="Next milestone"
            className="absolute right-0 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#007236] text-white flex items-center justify-center shadow-md hover:bg-[#005a2a] disabled:opacity-40 transition-colors"
          >
            <ChevronRightIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
