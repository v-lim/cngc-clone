import Image from "next/image";
import { cn } from "@/lib/utils";
import {
  PLANNING_FEATURES,
  PLANNING_HIGHLIGHTS,
  PLANNING_OVERLINE,
} from "@/lib/site-content";

const VARIANT_CLASS: Record<string, string> = {
  cyan: "cngc-card-gradient-cyan",
  green: "cngc-card-gradient-green",
  blue: "cngc-card-gradient-blue",
  navy: "cngc-card-gradient-navy",
};

export function ServiceCardsStrip() {
  return (
    <section className="relative w-full">
      <div className="relative w-full h-[192px] md:h-[160px] lg:h-[160px]">
        {/* Banner gradient bg */}
        <div className="absolute inset-x-0 top-[32px] h-[160px] cngc-services-banner overflow-hidden">
          <div className="absolute inset-0 bg-[url('/assets/img/sections/home/4.jpg')] bg-cover bg-center mix-blend-overlay opacity-25" />
        </div>

        <div className="relative max-w-[1440px] mx-auto h-full grid grid-cols-1 lg:grid-cols-12">
          {/* Left: MORE / SAFETY / ENERGY EFFICIENCY (vertically centered with banner) */}
          <div className="lg:col-span-7 flex items-center px-6 md:px-12 pt-[32px] gap-6 md:gap-10">
            <h2
              className="m-0 uppercase font-medium leading-none text-[#0E134B] select-none"
              style={{ fontSize: "clamp(48px, 7vw, 64px)" }}
            >
              {PLANNING_OVERLINE}
            </h2>
            <div className="flex flex-col text-[#212121]">
              {PLANNING_HIGHLIGHTS.map((h) => (
                <span
                  key={h}
                  className="text-[18px] md:text-[24px] lg:text-[28px] font-medium uppercase leading-tight"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>

          {/* Right: 4 cards 192x192, overflowing top of banner */}
          <div className="lg:col-span-5 flex items-start justify-end">
            {PLANNING_FEATURES.map((feat) => (
              <div
                key={feat.title}
                className={cn(
                  "relative shrink-0 flex flex-col items-center justify-center text-center px-2 md:px-3",
                  "w-[88px] h-[140px] sm:w-[120px] sm:h-[160px] md:w-[160px] md:h-[180px] lg:w-[192px] lg:h-[192px]",
                  VARIANT_CLASS[feat.variant]
                )}
              >
                <div className="w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 mb-2 md:mb-3 flex items-center justify-center">
                  <Image
                    src={feat.iconSrc}
                    alt=""
                    width={56}
                    height={56}
                    className="w-full h-full object-contain brightness-0 invert"
                    aria-hidden
                  />
                </div>
                <h3 className="text-white text-[11px] md:text-[13px] lg:text-[15px] font-semibold uppercase whitespace-pre-line leading-snug tracking-wide">
                  {feat.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
