import Image from "next/image";
import Link from "next/link";
import { SHOWCASE_CATEGORIES } from "@/data/content";
import { SectionHeading } from "@/components/ui/Bits";
import { container } from "@/components/ui/styles";

export default function CategoryShowcase() {
  return (
    <section className={`${container} py-16 sm:py-24`} aria-labelledby="cat-title">
      <SectionHeading eyebrow="Browse" title="Shop by Category" />
      <h2 id="cat-title" className="sr-only">Shop by category</h2>
      <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
        {SHOWCASE_CATEGORIES.map((c) => (
          <li key={c.slug}>
            <Link href={`/categories/${c.slug}`} className="group relative block aspect-[3/4] overflow-hidden bg-beige">
              <Image src={c.image} alt={`${c.name} category`} fill sizes="(min-width: 768px) 24vw, 48vw" className="object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight/70 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-3 text-center font-serif text-xl text-ivory sm:p-5 sm:text-3xl">{c.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
