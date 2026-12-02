import PageHeader from "@/components/ui/PageHeader";
import ShopSection from "@/components/products/ShopSection";
import { DemoNotice } from "@/components/ui/Bits";
import { container } from "@/components/ui/styles";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Shop All", "Browse the full LUNE ATELIER demo catalogue — dresses, shirts, denim, jackets, co-ord sets and accessories.", "/shop");

export default function ShopPage() {
  return (
    <>
      <PageHeader title="Shop All" eyebrow="The Collection" description="Search, filter and sort the full LUNE ATELIER catalogue." crumbs={[{ label: "Shop All" }]} />
      <div className={`${container} pt-8`}>
        <DemoNotice>Demonstration catalogue — all products, prices and stock levels are fictional.</DemoNotice>
      </div>
      <ShopSection />
    </>
  );
}
