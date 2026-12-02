import Link from "next/link";
import { getBestSellers } from "@/data/products";
import ProductGrid from "@/components/products/ProductGrid";
import { SectionHeading } from "@/components/ui/Bits";
import { btnOutline, container } from "@/components/ui/styles";

export default function BestSellers() {
  const products = getBestSellers(8);
  return (
    <section className="bg-white py-16 sm:py-24" aria-labelledby="best-title">
      <div className={container}>
        <SectionHeading eyebrow="Most Loved" title="Best Sellers" description="Demo bestsellers from the LUNE ATELIER catalogue. Products and prices are fictional and illustrative." />
        <h2 id="best-title" className="sr-only">Best sellers</h2>
        <ProductGrid products={products} />
        <div className="mt-12 text-center"><Link href="/shop?best=1" className={btnOutline}>View All Best Sellers</Link></div>
      </div>
    </section>
  );
}
