import Image from "next/image";
import { ABOUT_PARAGRAPH } from "@/lib/site-content";

export function AboutBrief() {
  return (
    <section className="relative px-6 md:px-8 py-12 md:py-16 max-w-[1440px] mx-auto">
      <div className="flex items-start gap-6 md:gap-8">
        <div className="hidden md:flex shrink-0 w-[80px] h-[80px] rounded-full bg-[#007236]/5 items-center justify-center">
          <Image
            src="/assets/logo/light-logo.svg"
            alt=""
            width={56}
            height={56}
            className="w-14 h-14 opacity-90"
            aria-hidden
          />
        </div>
        <p className="text-[#5a6470] text-[15px] md:text-[16px] leading-[1.85] max-w-[1100px] font-medium">
          <span className="text-[#212121] font-bold">
            Cambodian Natural Gas Corp., Ltd. (CNGC)
          </span>{" "}
          {ABOUT_PARAGRAPH.replace(
            "Cambodian Natural Gas Corp., Ltd. (CNGC) ",
            ""
          )}
        </p>
      </div>
    </section>
  );
}
