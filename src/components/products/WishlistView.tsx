"use client";

import { Heart } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { getProductById, type Product } from "@/data/products";
import ProductGrid from "./ProductGrid";
import { EmptyState } from "@/components/ui/Bits";

export default function WishlistView() {
  const { hydrated, wishlist } = useStore();
  if (!hydrated) {
    return <div className="grid grid-cols-2 gap-4 md:grid-cols-4" aria-busy="true">{[0, 1, 2, 3].map((i) => <div key={i} className="skeleton aspect-[4/5]" />)}</div>;
  }
  const products = wishlist.map(getProductById).filter((p): p is Product => !!p);
  if (products.length === 0) {
    return <EmptyState icon={<Heart className="h-9 w-9" />} title="Your wishlist is empty" text="Tap the heart on any product to save it here for later." cta="Discover Pieces" />;
  }
  return (
    <div>
      <p className="mb-8 text-sm text-muted">{products.length} saved {products.length === 1 ? "item" : "items"} — saved on this device.</p>
      <ProductGrid products={products} />
    </div>
  );
}
