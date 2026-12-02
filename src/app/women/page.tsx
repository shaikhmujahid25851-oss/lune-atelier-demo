import PageHeader from "@/components/ui/PageHeader";
import ShopSection from "@/components/products/ShopSection";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Women", "Women’s fashion at LUNE ATELIER — dresses, tops, denim, tailoring and co-ord sets.", "/women");

export default function WomenPage() {
  return (
    <>
      <PageHeader title="Women" eyebrow="Womenswear" description="Dresses, tailoring, denim and effortless everyday pieces." crumbs={[{ label: "Women" }]} />
      <ShopSection fixed={{ gender: "women" }} />
    </>
  );
}
