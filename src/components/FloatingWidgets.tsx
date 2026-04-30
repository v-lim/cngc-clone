"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ChatBubbleIcon, ChevronUpIcon } from "@/components/icons";

export function FloatingWidgets() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 md:bottom-6 md:right-6 z-50 flex flex-col items-center gap-3">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={cn(
          "w-12 h-12 rounded-full bg-white text-[#007236] shadow-[0_8px_24px_rgba(0,0,0,0.18)] flex items-center justify-center transition-all duration-300",
          showTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-3 pointer-events-none"
        )}
      >
        <ChevronUpIcon className="w-5 h-5" />
      </button>

      <button
        type="button"
        aria-label="Open chat"
        className="cngc-chat-pulse relative w-12 h-12 rounded-full bg-[#007236] text-white shadow-[0_8px_24px_rgba(0,114,54,0.45)] flex items-center justify-center hover:bg-[#005a2a] transition-colors"
      >
        <ChatBubbleIcon className="w-5 h-5" />
      </button>
    </div>
  );
}
