import PolicyPage from "@/components/ui/PolicyPage";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Return & Exchange Policy", "Sample return, exchange, refund and cancellation information for LUNE ATELIER — illustrative placeholder.", "/returns");

export default function ReturnsPage() {
  return (
    <PolicyPage
      title="Return & Exchange Policy"
      intro="Sample return, exchange and refund information for this demonstration store."
      sections={[
        { title: "Return Conditions (Sample)", body: <p>Items would typically need to be unworn, unwashed and returned with original tags and packaging. Sale or personalised items may be excluded. Final conditions will be set by the business owner.</p> },
        { title: "Exchange Instructions", body: <p>To request a size or colour exchange, contact the store on WhatsApp with your product name, Product ID and reason. The store will explain next steps and availability.</p> },
        { title: "Refund Information", body: <p>This demo does not process payments, so no refunds are issued through this website. Refund methods and timelines, if any, would be defined by the real business after verification.</p> },
        { title: "Cancellation Policy", body: <p>Order requests can be cancelled by contacting the store before dispatch. Because orders are only confirmed when the store accepts them, a cancelled request that has not been accepted has no charges.</p> },
        { title: "Damaged or Incorrect Items", body: <p>If an item arrives damaged or incorrect, contact the store promptly with photos so the issue can be reviewed.</p> },
      ]}
    />
  );
}
