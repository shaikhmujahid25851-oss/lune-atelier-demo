import PageHeader from "@/components/ui/PageHeader";
import CartView from "@/components/cart/CartView";
import { container } from "@/components/ui/styles";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Shopping Bag", "Review the items in your LUNE ATELIER shopping bag.", "/cart");

export default function CartPage() {
  return (
    <>
      <PageHeader title="Shopping Bag" crumbs={[{ label: "Shopping Bag" }]} />
      <section className={`${container} py-10 sm:py-14`}><CartView /></section>
    </>
  );
}
