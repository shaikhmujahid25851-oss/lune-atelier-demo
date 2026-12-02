"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Heart, Minus, Plus, Ruler, ShoppingBag } from "lucide-react";
import type { Product } from "@/data/products";
import { useStore } from "@/components/providers/StoreProvider";
import { maxQtyFor } from "@/lib/cart";
import { productEnquiryMessage, whatsappLink } from "@/lib/constants";
import { btnGold, btnOutline, btnPrimary, btnWhatsApp } from "@/components/ui/styles";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

export default function ProductPurchase({ product, onNavigate }: { product: Product; onNavigate?: () => void }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWished, toast } = useStore();
  const soldOut = product.stock === 0;
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0] : "");
  const [color, setColor] = useState(product.colors.length === 1 ? product.colors[0].name : "");
  const [qty, setQty] = useState(1);
  const [errors, setErrors] = useState<{ size?: string; color?: string }>({});
  const maxQty = maxQtyFor(product);
  const wished = isWished(product.id);

  function validate() {
    const e: { size?: string; color?: string } = {};
    if (!size || !product.sizes.includes(size)) e.size = "Please select a size.";
    if (!color || !product.colors.some((c) => c.name === color)) e.color = "Please select a colour.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function add(): boolean {
    if (soldOut) return false;
    if (!validate()) {
      toast("Please choose a size and colour first.", "error");
      return false;
    }
    const res = addToCart(product.id, size, color, qty);
    if (!res.ok) {
      toast(res.message, "error");
      return false;
    }
    toast(res.message, "success");
    return true;
  }

  function buyNow() {
    if (add()) {
      onNavigate?.();
      router.push("/checkout");
    }
  }

  return (
    <div className="space-y-6">
      {/* Colour */}
      <div role="radiogroup" aria-labelledby={`color-${product.id}`} aria-describedby={errors.color ? `color-err-${product.id}` : undefined}>
        <p id={`color-${product.id}`} className="mb-3 text-xs font-semibold uppercase tracking-[0.18em]">
          Colour: <span className="font-normal normal-case tracking-normal text-muted">{color || "Select a colour"}</span>
        </p>
        <div className="flex flex-wrap gap-3">
          {product.colors.map((c) => (
            <button
              key={c.name}
              type="button"
              role="radio"
              aria-checked={color === c.name}
              aria-label={c.name}
              title={c.name}
              onClick={() => { setColor(c.name); setErrors((e) => ({ ...e, color: undefined })); }}
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full border transition-all",
                color === c.name ? "border-midnight ring-1 ring-midnight ring-offset-2 ring-offset-ivory" : "border-midnight/20 hover:border-midnight/60",
              )}
            >
              <span className="h-7 w-7 rounded-full border border-black/10" style={{ background: c.hex }} />
            </button>
          ))}
        </div>
        {errors.color && <p id={`color-err-${product.id}`} role="alert" className="mt-2 text-sm text-red-700">{errors.color}</p>}
      </div>

      {/* Size */}
      <div role="radiogroup" aria-labelledby={`size-${product.id}`} aria-describedby={errors.size ? `size-err-${product.id}` : undefined}>
        <div className="mb-3 flex items-center justify-between gap-3">
          <p id={`size-${product.id}`} className="text-xs font-semibold uppercase tracking-[0.18em]">
            Size: <span className="font-normal normal-case tracking-normal text-muted">{size || "Select a size"}</span>
          </p>
          <Link href="/size-guide" onClick={onNavigate} className="inline-flex items-center gap-1.5 text-xs underline underline-offset-4 hover:text-champagne-dark">
            <Ruler className="h-3.5 w-3.5" aria-hidden /> Size Guide
          </Link>
        </div>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={size === s}
              onClick={() => { setSize(s); setErrors((e) => ({ ...e, size: undefined })); }}
              className={cn(
                "min-h-11 min-w-12 border px-3.5 text-sm transition-colors",
                size === s ? "border-midnight bg-midnight text-ivory" : "border-midnight/25 bg-white hover:border-midnight",
              )}
            >
              {s}
            </button>
          ))}
        </div>
        {errors.size && <p id={`size-err-${product.id}`} role="alert" className="mt-2 text-sm text-red-700">{errors.size}</p>}
      </div>

      {/* Quantity */}
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em]">Quantity</p>
        <div className="inline-flex items-center border border-midnight/25 bg-white" role="group" aria-label="Quantity">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1 || soldOut} className="flex h-12 w-12 items-center justify-center hover:bg-beige disabled:opacity-40" aria-label="Decrease quantity">
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-12 text-center text-sm font-medium" aria-live="polite">{soldOut ? 0 : qty}</span>
          <button type="button" onClick={() => setQty((q) => Math.min(maxQty, q + 1))} disabled={qty >= maxQty || soldOut} className="flex h-12 w-12 items-center justify-center hover:bg-beige disabled:opacity-40" aria-label="Increase quantity">
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <p className={cn("mt-2 text-sm", product.stockStatus === "In Stock" ? "text-[#1f7a4d]" : product.stockStatus === "Low Stock" ? "text-[#a05a12]" : "text-red-700")}>
          {product.stockStatus === "Low Stock" ? `Low stock — only ${product.stock} left (demo data)` : `${product.stockStatus} (demo data)`}
        </p>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button type="button" onClick={add} disabled={soldOut} className={btnPrimary}>
          <ShoppingBag className="h-4 w-4" aria-hidden /> {soldOut ? "Sold Out" : "Add to Cart"}
        </button>
        <button type="button" onClick={buyNow} disabled={soldOut} className={btnGold}>Buy Now</button>
        <button type="button" onClick={() => toggleWishlist(product.id)} aria-pressed={wished} className={btnOutline}>
          <Heart className={cn("h-4 w-4", wished && "fill-current")} aria-hidden /> {wished ? "Saved" : "Add to Wishlist"}
        </button>
        <a href={whatsappLink(productEnquiryMessage(product.name, product.id))} target="_blank" rel="noopener noreferrer" className={btnWhatsApp}>
          <WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp
        </a>
      </div>
    </div>
  );
}
