"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";

export default function WishlistLink() {
  const { wishlist } = useStore();
  return (
    <Link href="/wishlist" className="inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4 hover:text-champagne-dark">
      <Heart className="h-4 w-4" aria-hidden /> View wishlist ({wishlist.length})
    </Link>
  );
}
