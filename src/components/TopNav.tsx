"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import {
  NAV_ITEMS,
  PRICE_LOCATION,
  PRICE_PERIOD,
  PRICE_TICKER,
} from "@/lib/site-content";
import { MailIcon, MenuIcon, PhoneIcon } from "@/components/icons";

const SCROLL_TRIGGER = 80;

export function TopNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_TRIGGER);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop nav (≥1024px) */}
      <nav
        className={cn(
          "hidden lg:block fixed top-0 left-0 right-0 z-40 transition-all duration-300",
          scrolled
            ? "bg-white shadow-[0_2px_12px_rgba(0,0,0,0.08)]"
            : "bg-transparent"
        )}
      >
        {/* Top info bar — only shown when not scrolled */}
        <div
          className={cn(
            "border-b border-white/10 transition-all duration-300 overflow-hidden",
            scrolled ? "max-h-0 opacity-0" : "max-h-16 opacity-100"
          )}
        >
          <div className="max-w-[1440px] mx-auto px-8 flex items-center justify-end gap-6 py-2 text-[13px] text-white/90">
            <a
              href="tel:+855(0)23-232323"
              className="flex items-center gap-2 hover:text-white"
            >
              <PhoneIcon className="w-4 h-4 text-white/80" />
              <span>+855(0)23-232323</span>
            </a>
            <a
              href="mailto:info@cngc-kh.com"
              className="flex items-center gap-2 hover:text-white"
            >
              <MailIcon className="w-4 h-4 text-white/80" />
              <span>info@cngc-kh.com</span>
            </a>
            <div className="hidden xl:flex items-center gap-5 ml-2 pl-5 border-l border-white/15">
              {PRICE_TICKER.map((p) => (
                <div key={p.label} className="flex items-baseline gap-2">
                  <span className="font-medium">{p.label} :</span>
                  <span className="text-white">{p.price}</span>
                  <span
                    className={cn(
                      "text-[11px]",
                      p.trend === "up" && "text-[#8cc74d]",
                      p.trend === "flat" && "text-white/70"
                    )}
                  >
                    {p.delta}
                  </span>
                </div>
              ))}
              <span className="text-white/70 text-[11px]">
                {PRICE_LOCATION} {PRICE_PERIOD}
              </span>
            </div>
          </div>
        </div>

        {/* Main nav row */}
        <div
          className={cn(
            "max-w-[1440px] mx-auto px-8 flex items-center justify-between transition-all duration-300",
            scrolled ? "py-3" : "py-3"
          )}
        >
          <Link href="/" className="flex items-center" aria-label="CNGC home">
            <Image
              src={scrolled ? "/assets/logo/logo-dark.svg" : "/assets/logo/light-logo.svg"}
              alt="CNGC"
              width={68}
              height={68}
              className="h-[58px] w-auto transition-all duration-300"
              priority
            />
          </Link>

          <div className="flex items-center gap-8">
            <ul className="flex items-center gap-7">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={cn(
                      "text-[14px] font-medium uppercase tracking-wide transition-colors",
                      scrolled
                        ? "text-[#212121] hover:text-[#007236]"
                        : "text-white/95 hover:text-[#8cc74d]"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3 pl-6 border-l border-white/15">
              <button
                type="button"
                className={cn(
                  "flex items-center gap-2 text-[13px] font-medium",
                  scrolled ? "text-[#212121]" : "text-white/95"
                )}
                aria-label="Switch language"
              >
                <Image
                  src="/assets/img/flags/us.png"
                  alt="EN"
                  width={22}
                  height={14}
                  className="rounded-sm"
                />
                <span>EN</span>
              </button>
              <button
                type="button"
                aria-label="Open menu"
                className={cn(
                  "p-1 transition-colors",
                  scrolled ? "text-[#212121]" : "text-white"
                )}
              >
                <MenuIcon className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile nav (<1024px) */}
      <nav className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
        <div className="px-4 py-2 flex items-center justify-between">
          <Link href="/" aria-label="CNGC home" className="flex items-center">
            <Image
              src="/assets/logo/logo-dark.svg"
              alt="CNGC"
              width={48}
              height={48}
              className="h-12 w-auto"
              priority
            />
          </Link>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="flex items-center gap-1.5 text-[13px] font-medium text-[#212121]"
              aria-label="Switch language"
            >
              <Image
                src="/assets/img/flags/us.png"
                alt="EN"
                width={22}
                height={14}
                className="rounded-sm"
              />
              <span>EN</span>
            </button>
            <button
              type="button"
              aria-label="Open menu"
              className="p-1 text-[#212121]"
            >
              <MenuIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
