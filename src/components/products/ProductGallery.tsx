"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const go = (d: number) => setActive((a) => (a + d + images.length) % images.length);

  return (
    <div className="grid min-w-0 gap-3 md:grid-cols-[84px_1fr]">
      <div className="order-2 flex gap-3 md:order-1 md:flex-col" role="tablist" aria-label="Product image thumbnails">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-label={`Show image ${i + 1} of ${images.length}`}
            onClick={() => setActive(i)}
            className={cn("relative aspect-[4/5] w-20 shrink-0 overflow-hidden border bg-beige md:w-full", active === i ? "border-midnight" : "border-transparent opacity-70 hover:opacity-100")}
          >
            <Image src={src} alt="" fill sizes="84px" className="object-cover" />
          </button>
        ))}
      </div>
      <div className="relative order-1 aspect-[4/5] w-full overflow-hidden bg-beige md:order-2">
        <Image
          key={images[active]}
          src={images[active]}
          alt={`${name} — demo product image ${active + 1}`}
          fill
          priority
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="animate-fade-in object-cover"
        />
        {images.length > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 hover:bg-white" aria-label="Previous image">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => go(1)} className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 hover:bg-white" aria-label="Next image">
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
