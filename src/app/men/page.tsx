import PageHeader from "@/components/ui/PageHeader";
import ShopSection from "@/components/products/ShopSection";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Men", "Men’s fashion at LUNE ATELIER — shirts, tees, trousers, jackets and knitwear.", "/men");

export default function MenPage() {
  return (
    <>
      <PageHeader title="Men" eyebrow="Menswear" description="Considered shirts, tees, trousers and outerwear." crumbs={[{ label: "Men" }]} />
      <ShopSection fixed={{ gender: "men" }} />
    </>
  );
}
