import Link from "next/link";
import { cn } from "@/lib/utils";

/** Original LUNE ATELIER mark: a crescent moon cradling a fine hanger-line and a champagne star-dot. */
export function LogoMark({ className = "h-8 w-8", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const stroke = tone === "dark" ? "#171717" : "#F8F5EF";
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <path
        d="M31.5 5.2A19.5 19.5 0 1 0 42.8 31 15.5 15.5 0 0 1 31.5 5.2Z"
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M21 18.2a2 2 0 1 1 2 2v1.6M23 21.8 13.5 29h19L23 21.8Z" stroke="#C5A77D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="36" cy="14" r="1.9" fill="#C5A77D" />
    </svg>
  );
}

export default function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" aria-label="LUNE ATELIER — home" className={cn("group inline-flex items-center gap-2.5", className)}>
      <LogoMark tone={tone} className="h-8 w-8 shrink-0 transition-transform duration-500 group-hover:-rotate-12 sm:h-9 sm:w-9" />
      <span className="flex flex-col leading-none">
        <span className={cn("font-serif text-[1.35rem] font-semibold tracking-[0.22em] sm:text-2xl", tone === "dark" ? "text-midnight" : "text-ivory")}>
          LUNE
        </span>
        <span className={cn("mt-1 text-[0.58rem] font-medium uppercase tracking-[0.5em]", tone === "dark" ? "text-champagne-dark" : "text-champagne")}>
          Atelier
        </span>
      </span>
    </Link>
  );
}
