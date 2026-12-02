import Image from "next/image";
import Link from "next/link";
import { btnOutline, container } from "@/components/ui/styles";
import { pexels } from "@/lib/utils";

export default function BrandStory() {
  return (
    <section className={`${container} grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20`} aria-labelledby="story-title">
      <div className="relative mx-auto w-full max-w-md lg:max-w-none">
        <div className="relative aspect-[4/5] overflow-hidden bg-beige">
          <Image src={pexels(17945059)} alt="Woman in a black blazer and jeans posing in a studio" fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
        </div>
        <div className="absolute -bottom-6 right-0 hidden w-40 border-8 border-ivory sm:block lg:-right-8 lg:w-48">
          <div className="relative aspect-[3/4] bg-beige">
            <Image src={pexels(4066288)} alt="Man in a white crew-neck tee" fill sizes="200px" className="object-cover" />
          </div>
        </div>
      </div>
      <div className="min-w-0">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-champagne-dark">Our Story</p>
        <h2 id="story-title" className="text-4xl leading-tight sm:text-5xl lg:text-6xl">Designed for Your Everyday.</h2>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
          <p>LUNE ATELIER was imagined around a simple idea: great fashion shouldn’t shout. It should settle into your life, move with you, and quietly become part of how you tell your story.</p>
          <p>Each piece is shaped by clean lines, considered fabrics and a calm, moon-lit palette — designed to be worn on repeat and combined in endless ways, from early mornings to late evenings.</p>
          <p className="text-sm italic">LUNE ATELIER is a fictional brand created for the NEXORA portfolio. This story is illustrative.</p>
        </div>
        <Link href="/about" className={`${btnOutline} mt-8`}>Read Our Story</Link>
      </div>
    </section>
  );
}
