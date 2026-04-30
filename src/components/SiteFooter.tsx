import Image from "next/image";
import Link from "next/link";
import {
  FOOTER_ADDRESS,
  FOOTER_COPYRIGHT,
  FOOTER_CREDIT,
  FOOTER_EMAIL,
  FOOTER_EMAIL_LINK,
  FOOTER_PHONE,
  FOOTER_PHONE_LINK,
  FOOTER_QUICK_LINKS,
  FOOTER_SOCIALS,
} from "@/lib/site-content";
import {
  FacebookIcon,
  LinkedInIcon,
  LineIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  TelegramIcon,
  WeChatIcon,
  YouTubeIcon,
} from "@/components/icons";

const SOCIAL_ICON: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  facebook: FacebookIcon,
  linkedin: LinkedInIcon,
  telegram: TelegramIcon,
  line: LineIcon,
  wechat: WeChatIcon,
  youtube: YouTubeIcon,
  map: MapPinIcon,
};

export function SiteFooter() {
  return (
    <footer className="overflow-hidden">
      {/* Top dark bar: links + socials */}
      <div className="bg-[#3f3f3f] text-white/85 px-6 md:px-12 py-4">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-0 md:justify-between">
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[13px] md:text-[14px] font-medium">
            {FOOTER_QUICK_LINKS.map((l, idx) => (
              <li key={l.label} className="flex items-center gap-x-8">
                <span className="text-[#007236] mr-[-1.25rem]">•</span>
                <Link
                  href={l.href}
                  className={
                    idx === 0
                      ? "text-white hover:text-[#8cc74d] transition-colors"
                      : "text-white/55 hover:text-white transition-colors"
                  }
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            <span className="text-white/65 text-[13px] tracking-wider">FOLLOW US :</span>
            <ul className="flex items-center gap-3.5">
              {FOOTER_SOCIALS.map((s) => {
                const Icon = SOCIAL_ICON[s.icon];
                const external = s.href.startsWith("http");
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      aria-label={s.label}
                      className="text-white/85 hover:text-white transition-colors"
                    >
                      <Icon className="w-[18px] h-[18px]" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Main green-gradient brand bar */}
      <div className="cngc-footer-gradient text-white px-6 md:px-12 py-10 md:py-12 relative overflow-hidden">
        {/* Decorative wave */}
        <Image
          src="/assets/svg/bg/ma.svg"
          alt=""
          width={1200}
          height={300}
          className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
          aria-hidden
        />

        <div className="relative max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <Image
                src="/assets/logo/footer-logo-w.svg"
                alt="CNGC"
                width={260}
                height={64}
                className="h-14 md:h-16 w-auto"
              />
            </div>

            <ul className="space-y-3 text-[13px] md:text-[14px] text-white/95">
              <li className="flex items-start gap-3">
                <MapPinIcon className="w-4 h-4 mt-0.5 shrink-0 text-white/80" />
                <a
                  href="https://goo.gl/maps/ooPv3QxYJ2o2HXwv8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline leading-snug"
                >
                  {FOOTER_ADDRESS}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <PhoneIcon className="w-4 h-4 shrink-0 text-white/80" />
                <a href={FOOTER_PHONE_LINK} className="hover:underline">
                  {FOOTER_PHONE}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MailIcon className="w-4 h-4 shrink-0 text-white/80" />
                <a href={FOOTER_EMAIL_LINK} className="hover:underline">
                  {FOOTER_EMAIL}
                </a>
              </li>
            </ul>
          </div>

          {/* Center "Trusted Natural Gas Supplier" badge */}
          <div className="md:col-span-4 flex items-center justify-center">
            <Image
              src="/assets/logo/logo-footer.svg"
              alt="Trusted Natural Gas Supplier"
              width={300}
              height={140}
              className="h-24 md:h-28 w-auto opacity-95"
            />
          </div>

          {/* Sitemap pill */}
          <div className="md:col-span-3 flex md:justify-end">
            <Link
              href="/sitemap"
              className="inline-flex items-center justify-center px-7 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/30 text-white text-[14px] font-medium transition-colors"
            >
              Sitemap
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="relative max-w-[1440px] mx-auto mt-8 pt-5 border-t border-white/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-2 text-[12px] md:text-[13px] text-white/85">
          <span>{FOOTER_COPYRIGHT}</span>
          <span className="tracking-wider">{FOOTER_CREDIT}</span>
        </div>
      </div>
    </footer>
  );
}
