import Link from "next/link";
import type { ReactNode } from "react";
import { Info } from "lucide-react";
import { btnPrimary } from "./styles";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  return (
    <div className={`mb-10 sm:mb-14 ${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      {eyebrow && (
        <p className={`mb-3 text-xs font-semibold uppercase tracking-[0.3em] ${light ? "text-champagne" : "text-champagne-dark"}`}>{eyebrow}</p>
      )}
      <h2 className={`text-3xl leading-tight sm:text-4xl lg:text-5xl ${light ? "text-ivory" : ""}`}>{title}</h2>
      {description && <p className={`mt-4 text-base leading-relaxed ${light ? "text-ivory/75" : "text-muted"}`}>{description}</p>}
    </div>
  );
}

export function DemoNotice({ children }: { children: ReactNode }) {
  return (
    <div role="note" className="flex items-start gap-3 border border-champagne/60 bg-champagne/10 px-4 py-3 text-sm leading-relaxed text-charcoal">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark" aria-hidden />
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  text,
  href = "/shop",
  cta = "Continue Shopping",
}: {
  icon: ReactNode;
  title: string;
  text: string;
  href?: string;
  cta?: string;
}) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-16 text-center sm:py-24">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-midnight/15 text-champagne-dark">{icon}</div>
      <h2 className="text-3xl">{title}</h2>
      <p className="mt-3 text-muted">{text}</p>
      <Link href={href} className={`${btnPrimary} mt-8`}>{cta}</Link>
    </div>
  );
}

export function Price({ price, original, discount, size = "md" }: { price: number; original?: number; discount: number; size?: "md" | "lg" }) {
  const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;
  return (
    <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
      <span className={`font-semibold ${size === "lg" ? "text-2xl" : "text-sm sm:text-base"}`}>{fmt(price)}</span>
      {original && discount > 0 && (
        <>
          <span className={`text-muted line-through ${size === "lg" ? "text-base" : "text-xs sm:text-sm"}`}>
            <span className="sr-only">Original price </span>{fmt(original)}
          </span>
          <span className={`font-semibold text-[#8a3b2c] ${size === "lg" ? "text-sm" : "text-[0.7rem] sm:text-xs"}`}>{discount}% off</span>
        </>
      )}
    </p>
  );
}
