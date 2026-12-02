import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { DemoNotice } from "@/components/ui/Bits";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { btnPrimary, btnWhatsApp, container } from "@/components/ui/styles";
import { GENERAL_ENQUIRY_MESSAGE, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/constants";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Order Instructions", "How to order from LUNE ATELIER: your order request is sent to the store through WhatsApp and confirmed only after review.", "/order-instructions");

const steps = [
  ["Choose your pieces", "Browse the collection, select a size and colour, and add items to your bag."],
  ["Review your bag", "Adjust quantities, sizes and colours. Check the subtotal and estimated shipping."],
  ["Enter delivery details", "At checkout, fill in your name, mobile number, email and delivery address."],
  ["Place your order request", "Press “Place Order via WhatsApp”. WhatsApp opens with your order summary pre-filled."],
  ["Press Send in WhatsApp", "Review the message and press Send yourself. Nothing is sent automatically."],
  ["Wait for the store’s reply", "The store reviews availability and accepts your request. Your order is confirmed only then."],
];

export default function OrderInstructionsPage() {
  return (
    <>
      <PageHeader title="Order Instructions" eyebrow="How It Works" description="Ordering from LUNE ATELIER is simple, personal and happens on WhatsApp." crumbs={[{ label: "Order Instructions" }]} />
      <section className={`${container} max-w-4xl py-12`}>
        <DemoNotice><strong>Your order request will be shared with LUNE ATELIER through WhatsApp. Your order is not confirmed until the store reviews and accepts it.</strong></DemoNotice>
        <ol className="mt-10 space-y-6">
          {steps.map(([t, d], i) => (
            <li key={t} className="flex gap-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-champagne-dark font-serif text-2xl text-champagne-dark">{i + 1}</span>
              <div className="min-w-0"><h2 className="text-2xl">{t}</h2><p className="mt-1 text-muted">{d}</p></div>
            </li>
          ))}
        </ol>
        <div className="mt-12 bg-beige/60 p-6 sm:p-8">
          <h2 className="text-2xl">Good to know</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
            <li>No payment is collected on this website and online payment is currently unavailable.</li>
            <li>We never ask for card numbers, CVV, UPI PIN or banking passwords.</li>
            <li>If WhatsApp does not open, use the “Copy Order Summary” button and paste it into a chat with +91 82874 42290.</li>
            <li>Your bag stays saved on your device until you clear it.</li>
          </ul>
        </div>
        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          <Link href="/shop" className={btnPrimary}>Start Shopping</Link>
          <a href={whatsappLink(GENERAL_ENQUIRY_MESSAGE)} target="_blank" rel="noopener noreferrer" className={btnWhatsApp}><WhatsAppIcon className="h-4 w-4" /> WhatsApp</a>
          <a href={PHONE_TEL} className={btnPrimary}>Call {PHONE_DISPLAY}</a>
        </div>
      </section>
    </>
  );
}
