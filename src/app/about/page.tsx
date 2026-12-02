import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { btnPrimary, container } from "@/components/ui/styles";
import { pexels } from "@/lib/utils";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("About the Brand", "The story of LUNE ATELIER — a fictional premium fashion boutique demo built around calm, considered, everyday style.", "/about");

const values = [
  ["Considered Design", "Every silhouette is edited down to what matters: line, proportion and feel."],
  ["Made to Live In", "Soft, durable fabrics chosen for repeat wear, from morning to midnight."],
  ["Quietly Premium", "Understated detail and a restrained palette that let you stand out on your own terms."],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About LUNE ATELIER" eyebrow="Our Story" description="Wear Your Own Story." crumbs={[{ label: "About" }]} />
      <section className={`${container} grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-20`}>
        <div className="relative aspect-[4/5] overflow-hidden bg-beige">
          <Image src={pexels(1066171)} alt="Model in a blue dress in a moody studio" fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          <h2 className="text-4xl text-midnight sm:text-5xl">Designed for Your Everyday.</h2>
          <p>Named after the moon — constant, quiet and quietly captivating — LUNE ATELIER is a contemporary fashion boutique built on the belief that style is personal. Our pieces are designed to be the calm foundation of your wardrobe, not the loudest voice in the room.</p>
          <p>We work with clean silhouettes, tactile fabrics and a palette of midnight, ivory and champagne. Each collection is curated so that pieces mix, layer and last.</p>
          <p className="text-sm italic">LUNE ATELIER is a fictional brand and this page is illustrative content created for the NEXORA agency portfolio.</p>
        </div>
      </section>
      <section className="bg-midnight py-16 text-ivory">
        <div className={`${container} grid gap-10 md:grid-cols-3`}>
          {values.map(([t, d]) => (
            <div key={t}><h3 className="text-3xl text-champagne">{t}</h3><p className="mt-3 leading-relaxed text-ivory/75">{d}</p></div>
          ))}
        </div>
      </section>
      <section className="py-16 text-center">
        <h2 className="text-4xl sm:text-5xl">Find Your Signature Style.</h2>
        <Link href="/shop" className={`${btnPrimary} mt-8`}>Explore the Collection</Link>
      </section>
    </>
  );
}
