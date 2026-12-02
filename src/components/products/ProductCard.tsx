"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/data/products";
import { useStore } from "@/components/providers/StoreProvider";
import { Price } from "@/components/ui/Bits";
import { discountPercent, cn } from "@/lib/utils";

export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { toggleWishlist, isWished, openQuickView, addToCart, toast } = useStore();
  const wished = isWished(product.id);
  const discount = discountPercent(product.price, product.originalPrice);
  const soldOut = product.stock === 0;

  function quickAdd() {
    if (soldOut) return;
    if (product.sizes.length === 1 && product.colors.length === 1) {
      const res = addToCart(product.id, product.sizes[0], product.colors[0].name, 1);
      toast(res.message, res.ok ? "success" : "error");
      return;
    }
    toast("Please choose a size and colour.", "info");
    openQuickView(product);
  }

  return (
    <article className="group flex min-w-0 flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-beige">
        <Link href={`/product/${product.slug}`} className="absolute inset-0 block" aria-label={`View ${product.name}`}>
          <Image
            src={product.images[0]}
            alt={`${product.name} — demo product image`}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 50vw"
            className={cn("object-cover transition-all duration-700 group-hover:scale-105", soldOut && "opacity-70 grayscale")}
          />
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt=""
              fill
              sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 50vw"
              className="object-cover opacity-0 transition-opacity duration-700 md:group-hover:opacity-100"
            />
          )}
        </Link>
        <div className="pointer-events-none absolute left-2 top-2 flex flex-col items-start gap-1.5">
          {product.isNew && <span className="bg-midnight px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.15em] text-ivory">New</span>}
          {discount > 0 && <span className="bg-champagne px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.15em] text-midnight">-{discount}%</span>}
          {soldOut && <span className="bg-white px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.15em] text-midnight">Sold out</span>}
        </div>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={wished}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className="absolute right-1.5 top-1.5 flex h-11 w-11 items-center justify-center rounded-full bg-ivory/90 text-midnight transition-colors hover:bg-white"
        >
          <Heart className={cn("h-[18px] w-[18px]", wished && "fill-[#9b1b30] text-[#9b1b30]")} />
        </button>
      </div>

      <div className="mt-3 flex min-w-0 flex-1 flex-col">
        <p className="text-[0.65rem] uppercase tracking-[0.2em] text-muted">{product.category}</p>
        <h3 className="mt-1 break-words font-sans text-sm font-medium leading-snug tracking-normal sm:text-base">
          <Link href={`/product/${product.slug}`} className="hover:text-champagne-dark">{product.name}</Link>
        </h3>
        <div className="mt-1.5"><Price price={product.price} original={product.originalPrice} discount={discount} /></div>
        <div className="mt-2 flex items-center gap-1.5" aria-label={`Available colours: ${product.colors.map((c) => c.name).join(", ")}`}>
          {product.colors.slice(0, 4).map((c) => (
            <span key={c.name} title={c.name} className="h-3.5 w-3.5 rounded-full border border-black/15" style={{ background: c.hex }} />
          ))}
          {product.colors.length > 4 && <span className="text-xs text-muted">+{product.colors.length - 4}</span>}
        </div>
        <div className="mt-3 flex gap-2">
          <button type="button" onClick={() => openQuickView(product)} className="flex h-11 w-11 shrink-0 items-center justify-center border border-midnight/25 transition-colors hover:border-midnight hover:bg-midnight hover:text-ivory" aria-label={`Quick view ${product.name}`} title="Quick View">
            <Eye className="h-4 w-4" />
          </button>
          <button type="button" onClick={quickAdd} disabled={soldOut} className="flex h-11 min-w-0 flex-1 items-center justify-center gap-1.5 bg-midnight px-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-charcoal disabled:cursor-not-allowed disabled:opacity-50 sm:text-xs">
            <ShoppingBag className="hidden h-3.5 w-3.5 shrink-0 sm:block" aria-hidden />
            <span className="truncate" aria-hidden>{soldOut ? "Sold Out" : <><span className="min-[400px]:hidden">Add</span><span className="hidden min-[400px]:inline">Add to Cart</span></>}</span>
            <span className="sr-only">{soldOut ? "Sold out" : `Add ${product.name} to cart`}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
