"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { FacebookIcon, InstagramIcon, PinterestIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { useStore } from "@/components/providers/StoreProvider";
import { BRAND, GENERAL_ENQUIRY_MESSAGE, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/constants";
import { container } from "@/components/ui/styles";

const col = "mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-champagne";
const link = "inline-flex min-h-9 items-center text-sm text-ivory/75 transition-colors hover:text-champagne";

export default function Footer() {
  const { toast } = useStore();
  const social = (name: string) => toast(`${name} profile is a placeholder in this demo.`, "info");
  return (
    <footer className="mt-24 bg-midnight text-ivory">
      <div className={`${container} grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]`}>
        <div className="min-w-0">
          <Logo tone="light" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/70">
            {BRAND.tagline} {BRAND.support}
          </p>
          <div className="mt-5 flex gap-2">
            {[
              { n: "Instagram", i: <InstagramIcon /> },
              { n: "Facebook", i: <FacebookIcon /> },
              { n: "Pinterest", i: <PinterestIcon /> },
            ].map((s) => (
              <button key={s.n} type="button" onClick={() => social(s.n)} aria-label={`${s.n} (placeholder)`} className="flex h-11 w-11 items-center justify-center border border-ivory/25 transition-colors hover:border-champagne hover:text-champagne">
                {s.i}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h2 className={col}>Shop</h2>
          <ul>
            {[["Shop All", "/shop"], ["New Arrivals", "/new-arrivals"], ["Women", "/women"], ["Men", "/men"], ["Collections", "/collections"], ["Categories", "/categories"], ["Wishlist", "/wishlist"]].map(([l, h]) => (
              <li key={h}><Link href={h} className={link}>{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={col}>Customer Care</h2>
          <ul>
            {[["Order Instructions", "/order-instructions"], ["Size Guide", "/size-guide"], ["Shipping Information", "/shipping"], ["Returns & Exchanges", "/returns"], ["FAQ", "/faq"], ["Contact", "/contact"], ["About LUNE ATELIER", "/about"]].map(([l, h]) => (
              <li key={h}><Link href={h} className={link}>{l}</Link></li>
            ))}
          </ul>
        </div>
        <div className="min-w-0">
          <h2 className={col}>Contact</h2>
          <ul className="space-y-2 text-sm text-ivory/75">
            <li><a href={PHONE_TEL} className="inline-flex min-h-9 items-center gap-2 hover:text-champagne"><Phone className="h-4 w-4 shrink-0 text-champagne" aria-hidden /> {PHONE_DISPLAY}</a></li>
            <li className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-champagne" aria-hidden /> Email: placeholder — to be added</li>
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne" aria-hidden /> Studio address: placeholder — to be added</li>
          </ul>
          <a href={whatsappLink(GENERAL_ENQUIRY_MESSAGE)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-12 items-center gap-2 bg-[#1f7a4d] px-5 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#186540]">
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp Us
          </a>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className={`${container} py-6`}>
          <p className="mb-4 max-w-3xl text-xs leading-relaxed text-ivory/55">
            LUNE ATELIER is a fictional brand created as a NEXORA portfolio demonstration. Products, prices, stock, reviews and policies are illustrative. No payments are processed and orders are only requests until the store accepts them via WhatsApp.
          </p>
          <div className="flex flex-col gap-3 text-xs text-ivory/60 md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} LUNE ATELIER. Demo website by NEXORA.</p>
            <ul className="flex flex-wrap gap-x-5">
              {[["Shipping Policy", "/shipping"], ["Return & Exchange Policy", "/returns"], ["Privacy Policy", "/privacy"], ["Terms & Conditions", "/terms"]].map(([l, h]) => (
                <li key={h}><Link href={h} className="inline-flex min-h-9 items-center hover:text-champagne">{l}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
