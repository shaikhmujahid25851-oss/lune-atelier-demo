import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { COLLECTIONS, productsInCollection } from "@/data/content";
import { container } from "@/components/ui/styles";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Collections", "Explore LUNE ATELIER collections: New Arrivals, Everyday Essentials, Modern Classics, Statement Pieces, Casual and the Seasonal Edit.", "/collections");

export default function CollectionsPage() {
  return (
    <>
      <PageHeader title="Collections" eyebrow="Curated Edits" description="Six thoughtfully curated edits to shop by mood." crumbs={[{ label: "Collections" }]} />
      <section className={`${container} py-12`}>
        <ul className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {COLLECTIONS.map((c) => (
            <li key={c.slug}>
              <Link href={`/collections/${c.slug}`} className="group relative block aspect-[4/5] overflow-hidden bg-beige">
                <Image src={c.image} alt={`${c.title} collection`} fill sizes="(min-width: 1024px) 31vw, (min-width: 480px) 48vw, 100vw" className="object-cover transition-transform duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-midnight/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-ivory">
                  <div className="min-w-0">
                    <h2 className="text-3xl leading-none">{c.title}</h2>
                    <p className="mt-2 text-sm text-ivory/80">{productsInCollection(c).length} pieces · {c.blurb}</p>
                  </div>
                  <ArrowUpRight className="h-6 w-6 shrink-0" aria-hidden />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
