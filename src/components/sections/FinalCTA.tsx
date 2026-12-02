import Image from "next/image";
import Link from "next/link";
import { btnGold } from "@/components/ui/styles";
import { pexels } from "@/lib/utils";

export default function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-midnight py-24 text-center text-ivory sm:py-32" aria-labelledby="cta-title">
      <Image src={pexels(33714925)} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-30" />
      <div className="px-4">
        <h2 id="cta-title" className="mx-auto max-w-3xl text-4xl leading-tight sm:text-6xl lg:text-7xl">Find Your Signature Style.</h2>
        <p className="mx-auto mt-5 max-w-md text-ivory/75">Wear Your Own Story.</p>
        <Link href="/shop" className={`${btnGold} mt-9`}>Explore the Collection</Link>
      </div>
    </section>
  );
}
