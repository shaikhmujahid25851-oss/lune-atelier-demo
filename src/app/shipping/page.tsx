import PolicyPage from "@/components/ui/PolicyPage";
import { SHIPPING_RULES } from "@/lib/constants";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Shipping Policy", "Sample shipping information for LUNE ATELIER — illustrative placeholder policy.", "/shipping");

export default function ShippingPage() {
  return (
    <PolicyPage
      title="Shipping Policy"
      intro="Sample shipping information for this demonstration store."
      sections={[
        { title: "Shipping Information", body: <p>Orders are shared with the store via WhatsApp and reviewed individually. Shipping arrangements below are placeholders and will be confirmed by the store when it accepts your order.</p> },
        { title: "Shipping Charges (Sample)", body: <p>For demonstration purposes, orders of ₹{SHIPPING_RULES.freeAbove.toLocaleString("en-IN")} or more show free shipping; smaller orders show an estimated ₹{SHIPPING_RULES.flatRate} flat rate. The final charge, if any, is confirmed by the store.</p> },
        { title: "Delivery Estimates", body: <p>Delivery timelines are not guaranteed in this demo. The store will share an expected delivery window after reviewing availability and your address.</p> },
        { title: "Order Review & Cancellation", body: <p>An order is only a request until the store accepts it. To cancel or change an order request, contact the store on WhatsApp or by phone as early as possible. Cancellation terms are placeholders until confirmed by the business owner.</p> },
        { title: "Delivery Address", body: <p>Please provide a complete and accurate address with a valid PIN code and mobile number so the store can contact you about delivery.</p> },
      ]}
    />
  );
}
