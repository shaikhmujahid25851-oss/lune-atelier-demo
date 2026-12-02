"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { EmptyState, DemoNotice } from "@/components/ui/Bits";
import { btnOutline, btnPrimary, inputClass } from "@/components/ui/styles";
import OrderTotals from "./OrderTotals";
import { maxQtyFor } from "@/lib/cart";
import { formatINR } from "@/lib/utils";

export default function CartView() {
  const { hydrated, lines, totals, setQty, removeLine, changeVariant, clearCart, toast } = useStore();

  if (!hydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Loading your bag">
        {[0, 1].map((i) => <div key={i} className="skeleton h-40" />)}
      </div>
    );
  }

  if (lines.length === 0) {
    return <EmptyState icon={<ShoppingBag className="h-9 w-9" />} title="Your bag is empty" text="Discover pieces you love and add them to your bag." cta="Start Shopping" />;
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-14">
      <div className="min-w-0">
        <ul className="divide-y divide-midnight/10 border-y border-midnight/10">
          {lines.map((l) => {
            const max = maxQtyFor(l.product);
            return (
              <li key={l.key} className="grid grid-cols-[88px_1fr] gap-4 py-6 sm:grid-cols-[130px_1fr] sm:gap-6">
                <Link href={`/product/${l.product.slug}`} className="relative aspect-[4/5] w-full overflow-hidden bg-beige">
                  <Image src={l.product.images[0]} alt={`${l.product.name} — demo product image`} fill sizes="130px" className="object-cover" />
                </Link>
                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="break-words font-sans text-sm font-medium tracking-normal sm:text-base"><Link href={`/product/${l.product.slug}`} className="hover:text-champagne-dark">{l.product.name}</Link></h2>
                      <p className="mt-0.5 text-xs text-muted">ID: {l.product.id} · {formatINR(l.product.price)} each</p>
                    </div>
                    <p className="shrink-0 text-sm font-semibold sm:text-base">{formatINR(l.lineTotal)}</p>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:max-w-sm">
                    <div>
                      <label htmlFor={`size-${l.key}`} className="mb-1 block text-[0.65rem] uppercase tracking-[0.15em] text-muted">Size</label>
                      <select id={`size-${l.key}`} value={l.size} onChange={(e) => changeVariant(l.key, { size: e.target.value })} className={`${inputClass} min-h-11 py-2`}>
                        {l.product.sizes.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label htmlFor={`color-${l.key}`} className="mb-1 block text-[0.65rem] uppercase tracking-[0.15em] text-muted">Colour</label>
                      <select id={`color-${l.key}`} value={l.color} onChange={(e) => changeVariant(l.key, { color: e.target.value })} className={`${inputClass} min-h-11 py-2`}>
                        {l.product.colors.map((c) => <option key={c.name}>{c.name}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div className="inline-flex items-center border border-midnight/25 bg-white" role="group" aria-label={`Quantity for ${l.product.name}`}>
                      <button type="button" onClick={() => (l.qty > 1 ? setQty(l.key, l.qty - 1) : toast("Minimum quantity is 1. Use Remove to delete the item.", "info"))} disabled={l.qty <= 1} className="flex h-11 w-11 items-center justify-center hover:bg-beige disabled:opacity-40" aria-label="Decrease quantity"><Minus className="h-4 w-4" /></button>
                      <span className="w-10 text-center text-sm" aria-live="polite">{l.qty}</span>
                      <button type="button" onClick={() => setQty(l.key, l.qty + 1)} disabled={l.qty >= max} className="flex h-11 w-11 items-center justify-center hover:bg-beige disabled:opacity-40" aria-label="Increase quantity"><Plus className="h-4 w-4" /></button>
                    </div>
                    <button type="button" onClick={() => { removeLine(l.key); toast(`${l.product.name} removed from your bag.`, "info"); }} className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm text-muted underline underline-offset-4 hover:text-red-700">
                      <Trash2 className="h-4 w-4" aria-hidden /> Remove
                    </button>
                  </div>
                  {l.qty >= max && <p className="mt-2 text-xs text-[#a05a12]">Maximum available quantity (demo stock) reached.</p>}
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/shop" className={btnOutline}>Continue Shopping</Link>
          <button type="button" onClick={() => { clearCart(); toast("Your bag has been cleared.", "info"); }} className="min-h-12 px-4 text-sm underline underline-offset-4 hover:text-red-700">Clear Bag</button>
        </div>
      </div>

      <aside className="h-fit bg-white p-5 sm:p-8 lg:sticky lg:top-28" aria-label="Order summary">
        <h2 className="mb-5 text-3xl">Order Summary</h2>
        <OrderTotals subtotal={totals.subtotal} shipping={totals.shipping} total={totals.total} />
        <Link href="/checkout" className={`${btnPrimary} mt-6 w-full`}>Proceed to Checkout</Link>
        <div className="mt-4"><DemoNotice>Orders are sent to the store via WhatsApp. No payment is collected on this site.</DemoNotice></div>
      </aside>
    </div>
  );
}
