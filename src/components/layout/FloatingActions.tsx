"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { GENERAL_ENQUIRY_MESSAGE, PHONE_TEL, whatsappLink } from "@/lib/constants";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-4 right-3 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {showTop && (
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex h-11 w-11 animate-fade-in items-center justify-center rounded-full border border-midnight/20 bg-ivory shadow-lg hover:bg-beige" aria-label="Back to top">
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
      <a href={PHONE_TEL} className="flex h-11 w-11 items-center justify-center rounded-full bg-midnight text-ivory shadow-lg hover:bg-charcoal sm:hidden" aria-label="Call the store">
        <Phone className="h-5 w-5" />
      </a>
      <a href={whatsappLink(GENERAL_ENQUIRY_MESSAGE)} target="_blank" rel="noopener noreferrer" className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1f7a4d] text-white shadow-xl transition-transform hover:scale-105" aria-label="Chat with LUNE ATELIER on WhatsApp">
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
