import Image from "next/image";
import {
  PLANNING_BODY,
  PLANNING_KICKER,
  PLANNING_TITLE,
} from "@/lib/site-content";

export function ConstructionPlanning() {
  return (
    <section className="relative overflow-hidden py-10 md:py-16">
      {/* Decorative water-drop wireframe (left) */}
      <Image
        src="/assets/img/bg/bg-water-drop.png"
        alt=""
        width={520}
        height={620}
        className="absolute -left-12 top-12 w-[320px] md:w-[460px] opacity-70 pointer-events-none select-none"
        aria-hidden
      />
      {/* Decorative wave (right) */}
      <Image
        src="/assets/svg/bg/ma.svg"
        alt=""
        width={1200}
        height={400}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[60%] h-auto opacity-30 pointer-events-none select-none"
        aria-hidden
      />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-8">
        {/* Heading block with green vertical line */}
        <div className="relative pl-6 mb-12">
          <span
            aria-hidden
            className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#007236]"
          />
          <p className="text-[14px] md:text-[16px] font-medium text-[#212121] tracking-wide uppercase mb-2">
            {PLANNING_KICKER}
          </p>
          <h2 className="text-[28px] md:text-[32px] font-medium text-[#007236] leading-tight m-0">
            {PLANNING_TITLE}
          </h2>
        </div>

        {/* Body paragraph */}
        <p className="ml-0 md:ml-[160px] max-w-[840px] text-[#5a6470] text-[15px] md:text-[16px] leading-[1.85]">
          {PLANNING_BODY}
        </p>
      </div>
    </section>
  );
}
