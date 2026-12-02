import PageHeader from "@/components/ui/PageHeader";
import ShopSection from "@/components/products/ShopSection";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("New Arrivals", "The latest pieces to join LUNE ATELIER — fresh silhouettes and seasonal essentials.", "/new-arrivals");

export default function NewArrivalsPage() {
  return (
    <>
      <PageHeader title="New Arrivals" eyebrow="Just In" description="The newest pieces to join the atelier." crumbs={[{ label: "New Arrivals" }]} />
      <ShopSection fixed={{ onlyNew: true }} />
    </>
  );
}
