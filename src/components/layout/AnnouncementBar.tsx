import Link from "next/link";
import { SHIPPING_RULES } from "@/lib/constants";

export default function AnnouncementBar() {
  return (
    <div className="bg-midnight text-ivory">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-center gap-0.5 px-4 py-2 text-center text-[0.68rem] uppercase leading-snug tracking-[0.16em] sm:flex-row sm:gap-6 sm:text-xs">
        <Link href="/new-arrivals" className="hover:text-champagne">
          Discover the New Collection — Explore LUNE ATELIER
        </Link>
        <span className="hidden text-champagne sm:inline" aria-hidden>•</span>
        <span className="text-ivory/70">
          Sample policy: free shipping above ₹{SHIPPING_RULES.freeAbove.toLocaleString("en-IN")} (placeholder)
        </span>
      </div>
    </div>
  );
}
