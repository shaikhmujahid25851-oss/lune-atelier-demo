import PageHeader from "@/components/ui/PageHeader";
import WishlistView from "@/components/products/WishlistView";
import { container } from "@/components/ui/styles";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Wishlist", "Your saved LUNE ATELIER favourites.", "/wishlist");

export default function WishlistPage() {
  return (
    <>
      <PageHeader title="Wishlist" crumbs={[{ label: "Wishlist" }]} />
      <section className={`${container} py-10 sm:py-14`}><WishlistView /></section>
    </>
  );
}
