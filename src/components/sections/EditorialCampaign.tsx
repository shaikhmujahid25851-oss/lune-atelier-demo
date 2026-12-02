import Image from "next/image";
import Link from "next/link";
import { btnGold, container } from "@/components/ui/styles";
import { pexels } from "@/lib/utils";

export default function EditorialCampaign() {
  return (
    <section className="overflow-hidden bg-midnight py-16 text-ivory sm:py-24" aria-labelledby="campaign-title">
      <div className={`${container} grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16`}>
        <div className="min-w-0">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-champagne">Editorial Campaign</p>
          <h2 id="campaign-title" className="text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            Golden Hour, <em className="text-champagne">Reimagined.</em>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ivory/75 sm:text-lg">
            Soft linen, fluid satin and sculpted denim — a campaign shot in warm light, celebrating pieces that move effortlessly from city streets to long evenings.
          </p>
          <Link href="/collections/seasonal-edit" className={`${btnGold} mt-8`}>Shop Collection</Link>
        </div>
        <div className="grid grid-cols-3 items-end gap-2.5 sm:gap-5">
          {[
            { id: 8576047, alt: "Woman in a red polka-dot dress at a mirror", cls: "aspect-[3/5]" },
            { id: 19110954, alt: "Woman in a denim jacket and jeans in a sunlit park", cls: "aspect-[3/4.2] sm:mb-10" },
            { id: 5010342, alt: "Man in a yellow jacket by a vintage car", cls: "aspect-[3/5]" },
          ].map((img) => (
            <div key={img.id} className={`relative overflow-hidden bg-charcoal ${img.cls}`}>
              <Image src={pexels(img.id)} alt={img.alt} fill sizes="(min-width: 1024px) 22vw, 32vw" className="object-cover transition-transform duration-1000 hover:scale-105" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
