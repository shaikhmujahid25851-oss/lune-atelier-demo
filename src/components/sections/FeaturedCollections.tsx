import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS } from "@/data/content";
import { SectionHeading } from "@/components/ui/Bits";
import { container } from "@/components/ui/styles";

export default function FeaturedCollections() {
  return (
    <section className={`${container} py-16 sm:py-24`} aria-labelledby="collections-title">
      <SectionHeading eyebrow="Curated for You" title="Featured Collections" description="Six edits, each designed to help you build a wardrobe that feels entirely yours." />
      <h2 id="collections-title" className="sr-only">Featured collections</h2>
      <ul className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {COLLECTIONS.map((c, i) => (
          <li key={c.slug}>
            <Link href={`/collections/${c.slug}`} className="group relative block aspect-[4/5] overflow-hidden bg-beige">
              <Image src={c.image} alt={`${c.title} collection — LUNE ATELIER`} fill sizes="(min-width: 1024px) 31vw, (min-width: 480px) 48vw, 100vw" className="object-cover transition-transform duration-1000 group-hover:scale-105" loading={i < 2 ? "eager" : "lazy"} />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-midnight/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-ivory">
                <div className="min-w-0">
                  <h3 className="text-3xl leading-none">{c.title}</h3>
                  <p className="mt-2 text-sm text-ivory/80">{c.blurb}</p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-ivory/60 transition-colors group-hover:bg-ivory group-hover:text-midnight"><ArrowUpRight className="h-5 w-5" aria-hidden /></span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
