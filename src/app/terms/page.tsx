import PolicyPage from "@/components/ui/PolicyPage";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Terms & Conditions", "Sample terms and conditions for the LUNE ATELIER demo store — illustrative placeholder.", "/terms");

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms & Conditions"
      intro="Sample terms for this demonstration website."
      sections={[
        { title: "Demonstration Website", body: <p>LUNE ATELIER is a fictional brand created as a NEXORA portfolio demo. Product information, prices, stock levels and reviews are illustrative only.</p> },
        { title: "Orders", body: <p>Placing an order on this site generates a WhatsApp message addressed to the store. It is a request to purchase, not a confirmed order. A contract is only formed when the store reviews and accepts your request.</p> },
        { title: "Pricing & Availability", body: <p>Prices are shown in INR and may change. Availability is demo data and must be confirmed by the store.</p> },
        { title: "Payments", body: <p>No online payment gateway is configured. Any payment arrangement will be agreed directly with the store.</p> },
        { title: "Intellectual Property", body: <p>The LUNE ATELIER name, logo and design are original to this demo. Photography is sourced from Pexels under its licence.</p> },
        { title: "Changes", body: <p>These terms are placeholders and will be replaced by terms verified by the business owner.</p> },
      ]}
    />
  );
}
