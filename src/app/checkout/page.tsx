import PageHeader from "@/components/ui/PageHeader";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import { container } from "@/components/ui/styles";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Checkout", "Complete your LUNE ATELIER order request — sent to the store via WhatsApp for review.", "/checkout");

export default function CheckoutPage() {
  return (
    <>
      <PageHeader title="Checkout" crumbs={[{ label: "Shopping Bag", href: "/cart" }, { label: "Checkout" }]} />
      <section className={`${container} py-10 sm:py-14`}><CheckoutForm /></section>
    </>
  );
}
