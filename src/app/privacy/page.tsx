import PolicyPage from "@/components/ui/PolicyPage";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Privacy Policy", "How the LUNE ATELIER demo handles your information — illustrative placeholder policy.", "/privacy");

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      intro="How this demonstration website handles your information."
      sections={[
        { title: "What We Store on Your Device", body: <p>Your shopping bag and wishlist are saved in your browser’s localStorage so they persist between visits. This data stays on your device and is not sent to a server by this website.</p> },
        { title: "Order Details", body: <p>When you press “Place Order”, your name, phone, email, delivery address and order items are placed into a WhatsApp message that you review and send yourself. This website does not store those details on a server.</p> },
        { title: "Payments", body: <p>We do not collect card numbers, CVV, UPI PIN, banking passwords or any payment credentials. No payment gateway is connected.</p> },
        { title: "Demo Forms", body: <p>The newsletter and contact forms are demo-only: submissions are not saved or transmitted anywhere.</p> },
        { title: "Third Parties", body: <p>Opening WhatsApp hands your message to WhatsApp, which has its own privacy policy. Product photography is loaded from the Pexels image CDN.</p> },
        { title: "Contact", body: <p>For privacy questions, contact the store through WhatsApp or the Contact page. A formal privacy officer and email are placeholders until the business owner provides them.</p> },
      ]}
    />
  );
}
