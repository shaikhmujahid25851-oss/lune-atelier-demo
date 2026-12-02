import Image from "next/image";
import Link from "next/link";
import { btnOutline, btnPrimary, container } from "@/components/ui/styles";
import { pexels } from "@/lib/utils";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ivory" aria-labelledby="hero-title">
      <div className={`${container} grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1fr_1.05fr] lg:gap-8 lg:py-0`}>
        <div className="order-2 min-w-0 animate-fade-up lg:order-1 lg:py-24">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-champagne-dark">The New Collection</p>
          <h1 id="hero-title" className="text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl xl:text-[5.2rem]">
            Style That Speaks <em className="font-normal text-champagne-dark">Without Saying</em> a Word.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            Discover modern silhouettes, timeless essentials, and thoughtfully curated pieces made for your everyday expression.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/shop" className={btnPrimary}>Shop Collection</Link>
            <Link href="/about" className={btnOutline}>Discover More</Link>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-midnight/15 pt-6 text-center sm:text-left">
            {[["35", "Demo pieces"], ["10", "Categories"], ["6", "Collections"]].map(([n, l]) => (
              <div key={l}><dt className="font-serif text-3xl">{n}</dt><dd className="text-[0.65rem] uppercase tracking-[0.15em] text-muted">{l}</dd></div>
            ))}
          </dl>
        </div>

        <div className="relative order-1 mx-auto grid w-full max-w-xl grid-cols-[1.4fr_1fr] gap-3 sm:gap-5 lg:order-2 lg:max-w-none lg:py-12">
          <div className="relative aspect-[3/4.4] animate-fade-up overflow-hidden bg-beige lg:aspect-[3/4.6]">
            <Image src={pexels(38898771)} alt="Model in an oversized tailored blazer — LUNE ATELIER editorial" fill priority sizes="(min-width: 1024px) 30vw, 55vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-end gap-3 pb-6 sm:gap-5 lg:pb-14">
            <div className="relative aspect-[3/4] overflow-hidden bg-beige">
              <Image src={pexels(29124227)} alt="Woman in a black slip dress on a city street" fill priority sizes="(min-width: 1024px) 22vw, 40vw" className="object-cover" />
            </div>
            <div className="border border-champagne/60 p-3 text-center sm:p-4">
              <p className="font-serif text-lg italic leading-snug sm:text-xl">“Wear Your Own Story.”</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
