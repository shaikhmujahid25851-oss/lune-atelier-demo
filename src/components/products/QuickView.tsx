"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import ProductPurchase from "./ProductPurchase";
import { Price } from "@/components/ui/Bits";
import { discountPercent } from "@/lib/utils";

export default function QuickView() {
  const { quickViewProduct: product, closeQuickView } = useStore();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!product) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeQuickView();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [product, closeQuickView]);

  if (!product) return null;
  const discount = discountPercent(product.price, product.originalPrice);

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={`Quick view: ${product.name}`}>
      <button type="button" className="absolute inset-0 bg-midnight/60 backdrop-blur-sm" onClick={closeQuickView} aria-label="Close quick view" tabIndex={-1} />
      <div className="relative z-10 grid max-h-[92vh] w-full max-w-4xl animate-fade-up grid-cols-1 overflow-y-auto bg-ivory sm:grid-cols-2">
        <button ref={closeRef} type="button" onClick={closeQuickView} className="absolute right-2 top-2 z-20 flex h-11 w-11 items-center justify-center bg-ivory/90 hover:bg-beige" aria-label="Close quick view">
          <X className="h-5 w-5" />
        </button>
        <div className="relative aspect-[4/3] w-full bg-beige sm:aspect-auto sm:min-h-[520px]">
          <Image src={product.images[0]} alt={`${product.name} — demo product image`} fill sizes="(min-width: 640px) 450px, 100vw" className="object-cover" />
        </div>
        <div className="min-w-0 p-5 sm:p-8">
          <p className="text-xs uppercase tracking-[0.25em] text-champagne-dark">{product.category}</p>
          <h2 className="mt-2 pr-10 text-3xl leading-tight">{product.name}</h2>
          <div className="mt-3"><Price price={product.price} original={product.originalPrice} discount={discount} size="lg" /></div>
          <p className="mt-4 text-sm leading-relaxed text-muted">{product.description}</p>
          <div className="mt-6">
            <ProductPurchase product={product} onNavigate={closeQuickView} />
          </div>
          <Link href={`/product/${product.slug}`} onClick={closeQuickView} className="mt-6 inline-block text-sm underline underline-offset-4 hover:text-champagne-dark">
            View full details
          </Link>
        </div>
      </div>
    </div>
  );
}
