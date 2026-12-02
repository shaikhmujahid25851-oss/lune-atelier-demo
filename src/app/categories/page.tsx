import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { CATEGORY_LIST } from "@/data/content";
import { PRODUCTS } from "@/data/products";
import { container } from "@/components/ui/styles";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Clothing Categories", "Shop LUNE ATELIER by category: t-shirts, shirts, tops, dresses, jeans, trousers, jackets, sweatshirts, co-ord sets and accessories.", "/categories");

export default function CategoriesPage() {
  return (
    <>
      <PageHeader title="Clothing Categories" eyebrow="Browse" description="Find exactly what you’re looking for." crumbs={[{ label: "Categories" }]} />
      <section className={`${container} py-12`}>
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
          {CATEGORY_LIST.map((c) => (
            <li key={c.slug}>
              <Link href={`/categories/${c.slug}`} className="group relative block aspect-[3/4] overflow-hidden bg-beige">
                <Image src={c.image} alt={`${c.name} category`} fill sizes="(min-width: 1024px) 19vw, (min-width: 768px) 32vw, 48vw" className="object-cover transition-transform duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/75 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3 text-center text-ivory sm:p-4">
                  <span className="block font-serif text-xl sm:text-2xl">{c.name}</span>
                  <span className="text-xs uppercase tracking-[0.15em] text-ivory/70">{PRODUCTS.filter((p) => p.categorySlug === c.slug).length} items</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
