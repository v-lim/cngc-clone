import Image from "next/image";
import {
  SERVICES_BODY,
  SERVICES_CTA,
  SERVICES_KICKER,
  SERVICES_TITLE,
} from "@/lib/site-content";

export function ServicesSection() {
  return (
    <section className="relative px-6 md:px-8 py-14 md:py-20 overflow-hidden">
      <div className="relative max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: heading + body + CTA */}
        <div className="lg:col-span-7">
          <div className="relative pl-6 mb-8">
            <span
              aria-hidden
              className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#007236]"
            />
            <p className="text-[14px] md:text-[16px] font-medium text-[#212121] tracking-wide uppercase mb-2">
              {SERVICES_KICKER}
            </p>
            <h2 className="text-[28px] md:text-[32px] font-medium text-[#007236] leading-tight m-0">
              {SERVICES_TITLE}
            </h2>
          </div>

          <p className="ml-0 md:ml-[24px] max-w-[760px] text-[#5a6470] text-[15px] md:text-[16px] leading-[1.85] mb-7">
            {SERVICES_BODY}
          </p>

          <div className="ml-0 md:ml-[24px]">
            <button
              type="button"
              className="inline-flex items-center justify-center px-7 py-2.5 rounded-full border border-[#007236] text-[#007236] text-[14px] font-medium hover:bg-[#007236] hover:text-white transition-colors"
            >
              {SERVICES_CTA}
            </button>
          </div>
        </div>

        {/* Right: decorative wireframe sphere with "24" */}
        <div className="lg:col-span-5 relative h-[260px] md:h-[320px] flex items-center justify-center">
          <Image
            src="/assets/svg/bg/gear.svg"
            alt=""
            width={400}
            height={400}
            className="w-[280px] md:w-[360px] h-auto opacity-80 pointer-events-none select-none"
            aria-hidden
          />
        </div>
      </div>
    </section>
  );
}
