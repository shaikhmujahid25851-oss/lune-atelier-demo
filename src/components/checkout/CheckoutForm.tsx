"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Ban, CheckCircle2, Copy, Loader2, Lock, MessageCircle, Phone, ShoppingBag } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import OrderTotals from "@/components/cart/OrderTotals";
import { DemoNotice, EmptyState } from "@/components/ui/Bits";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { btnGold, btnOutline, btnPrimary, btnWhatsApp, inputClass } from "@/components/ui/styles";
import { GENERAL_ENQUIRY_MESSAGE, INDIAN_STATES, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_NUMBER, whatsappLink } from "@/lib/constants";
import { buildOrderMessage, copyText, normaliseMobile, orderWhatsAppUrl, validateCustomer, type CustomerDetails, type ValidationErrors } from "@/lib/whatsapp";
import { formatINR, cn } from "@/lib/utils";

const EMPTY: CustomerDetails = { name: "", mobile: "", email: "", house: "", street: "", city: "", state: "", pin: "", instructions: "" };
const COD_LABEL = "Cash on Delivery (demo option — no payment collected online)";
const FIELD_ORDER = ["name", "mobile", "email", "house", "street", "city", "state", "pin"];

function Field({ id, label, error, optional, children }: { id: string; label: string; error?: string; optional?: boolean; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em]">
        {label} {optional ? <span className="font-normal normal-case tracking-normal text-muted">(optional)</span> : <span aria-hidden className="text-red-700">*</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-red-700">{error}</p>}
    </div>
  );
}

export default function CheckoutForm() {
  const { hydrated, lines, totals, clearCart, toast } = useStore();
  const [form, setForm] = useState<CustomerDetails>(EMPTY);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [payment, setPayment] = useState<"cod" | "online">("cod");
  const [placing, setPlacing] = useState(false);
  const [phase, setPhase] = useState<"form" | "handoff" | "done">("form");
  const [handoff, setHandoff] = useState<{ message: string; url: string } | null>(null);

  const set = (k: keyof CustomerDetails) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };
  const props = (k: keyof CustomerDetails) => ({
    id: k,
    name: k,
    value: form[k],
    onChange: set(k),
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
    className: cn(inputClass, errors[k] && "border-red-700"),
  });

  function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    if (lines.length === 0) {
      toast("Your bag is empty. Add a product before placing an order.", "error");
      return;
    }
    const errs = validateCustomer(form);
    setErrors(errs);
    const firstBad = FIELD_ORDER.find((f) => errs[f]);
    if (firstBad) {
      toast("Please correct the highlighted fields.", "error");
      document.getElementById(firstBad)?.focus();
      return;
    }
    if (payment !== "cod") {
      toast("Online payment is not available. Please choose Cash on Delivery.", "error");
      return;
    }
    setPlacing(true);
    const customer: CustomerDetails = { ...form, name: form.name.trim(), email: form.email.trim(), mobile: `+91 ${normaliseMobile(form.mobile)}`, pin: form.pin.trim() };
    const message = buildOrderMessage(customer, lines, totals, COD_LABEL);
    const url = orderWhatsAppUrl(message);
    // Opened only because the customer pressed "Place Order". The customer must press Send in WhatsApp.
    window.open(url, "_blank", "noopener,noreferrer");
    setHandoff({ message, url });
    setPhase("handoff");
    setPlacing(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function copySummary(text: string) {
    const ok = await copyText(text);
    toast(ok ? "Order summary copied. Paste it into WhatsApp." : "Could not copy automatically — select the text above and copy it manually.", ok ? "success" : "error");
  }

  if (!hydrated) {
    return <div className="skeleton h-96" aria-busy="true" aria-label="Loading checkout" />;
  }

  if (phase === "done") {
    return (
      <div className="mx-auto max-w-xl py-10 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-champagne-dark" aria-hidden />
        <h2 className="mt-5 text-4xl">Bag cleared</h2>
        <p className="mt-3 text-muted">Thank you. Your order request was handed to WhatsApp. Remember: your order is not confirmed until LUNE ATELIER reviews and accepts it.</p>
        <Link href="/" className={`${btnPrimary} mt-8`}>Return to Store</Link>
      </div>
    );
  }

  if (phase === "handoff" && handoff) {
    return (
      <div className="mx-auto max-w-2xl" role="region" aria-labelledby="handoff-title">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#1f7a4d] text-white"><WhatsAppIcon className="h-8 w-8" /></div>
          <h2 id="handoff-title" className="mt-6 text-4xl sm:text-5xl">Your WhatsApp order message is ready.</h2>
          <p className="mt-4 leading-relaxed text-muted">Please send the pre-filled message in WhatsApp. The store must review and accept your request before your order is confirmed.</p>
        </div>
        <div className="mt-6"><DemoNotice><strong>Not confirmed yet.</strong> Opening WhatsApp does not place a confirmed order, and no payment has been collected. Your bag is still saved until you choose to clear it below.</DemoNotice></div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a href={handoff.url} target="_blank" rel="noopener noreferrer" className={btnWhatsApp}><WhatsAppIcon className="h-4 w-4" /> Open WhatsApp Again</a>
          <button type="button" onClick={() => copySummary(handoff.message)} className={btnOutline}><Copy className="h-4 w-4" aria-hidden /> Copy Order Summary</button>
          <a href={PHONE_TEL} className={btnOutline}><Phone className="h-4 w-4" aria-hidden /> Call Store</a>
          <Link href="/cart" className={btnOutline}><ShoppingBag className="h-4 w-4" aria-hidden /> View Cart</Link>
          <Link href="/" className={btnPrimary}>Return to Store</Link>
          <button type="button" onClick={() => setPhase("form")} className={btnOutline}>Edit Order Details</button>
        </div>

        <div className="mt-8">
          <label htmlFor="order-preview" className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em]">Message preview (fallback — copy if WhatsApp did not open)</label>
          <textarea id="order-preview" readOnly value={handoff.message} rows={14} onFocus={(e) => e.currentTarget.select()} className={`${inputClass} font-mono text-xs leading-relaxed`} />
          <p className="mt-2 text-xs text-muted">Send it to {`+${WHATSAPP_NUMBER.slice(0, 2)} ${WHATSAPP_NUMBER.slice(2, 7)} ${WHATSAPP_NUMBER.slice(7)}`} on WhatsApp.</p>
        </div>

        <div className="mt-8 border-t border-midnight/15 pt-6 text-center">
          <p className="mb-3 text-sm text-muted">Once you have sent the message in WhatsApp, you can clear your bag.</p>
          <button type="button" onClick={() => { clearCart(); setPhase("done"); toast("Bag cleared.", "info"); }} className={btnGold}>I’ve sent the message — clear my bag</button>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return <EmptyState icon={<ShoppingBag className="h-9 w-9" />} title="Your bag is empty" text="Add a product to your bag before checking out." cta="Start Shopping" />;
  }

  return (
    <form onSubmit={placeOrder} noValidate className="grid gap-10 lg:grid-cols-[1fr_420px] lg:gap-14">
      <div className="min-w-0 space-y-10">
        <DemoNotice><strong>Your order request will be shared with LUNE ATELIER through WhatsApp. Your order is not confirmed until the store reviews and accepts it.</strong></DemoNotice>

        <fieldset>
          <legend className="mb-5 text-3xl">Contact Details</legend>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2"><Field id="name" label="Full Name" error={errors.name}><input {...props("name")} autoComplete="name" /></Field></div>
            <Field id="mobile" label="Mobile Number" error={errors.mobile}><input {...props("mobile")} type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" /></Field>
            <Field id="email" label="Email Address" error={errors.email}><input {...props("email")} type="email" inputMode="email" autoComplete="email" /></Field>
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-5 text-3xl">Delivery Address</legend>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="house" label="House / Flat Number" error={errors.house}><input {...props("house")} autoComplete="address-line1" /></Field>
            <Field id="street" label="Street / Area" error={errors.street}><input {...props("street")} autoComplete="address-line2" /></Field>
            <Field id="city" label="City" error={errors.city}><input {...props("city")} autoComplete="address-level2" /></Field>
            <Field id="state" label="State" error={errors.state}>
              <select {...props("state")} autoComplete="address-level1">
                <option value="">Select state</option>
                {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </Field>
            <Field id="pin" label="PIN Code" error={errors.pin}><input {...props("pin")} inputMode="numeric" maxLength={6} autoComplete="postal-code" placeholder="110001" /></Field>
            <div className="sm:col-span-2">
              <Field id="instructions" label="Delivery Instructions" optional>
                <textarea id="instructions" name="instructions" value={form.instructions} onChange={set("instructions")} rows={3} maxLength={300} className={inputClass} placeholder="Landmark, preferred time, etc." />
              </Field>
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-5 text-3xl">Payment Preference</legend>
          <div className="space-y-3">
            <label className={cn("flex min-h-14 cursor-pointer items-start gap-3 border p-4", payment === "cod" ? "border-midnight bg-white" : "border-midnight/25")}>
              <input type="radio" name="payment" value="cod" checked={payment === "cod"} onChange={() => setPayment("cod")} className="mt-1 h-4 w-4 accent-midnight" />
              <span><span className="block font-medium">Cash on Delivery</span><span className="text-sm text-muted">Illustrative demo option. Availability is confirmed by the store; nothing is paid on this website.</span></span>
            </label>
            <label className="flex min-h-14 cursor-not-allowed items-start gap-3 border border-midnight/15 bg-beige/40 p-4 opacity-70">
              <input type="radio" name="payment" value="online" disabled className="mt-1 h-4 w-4" />
              <span><span className="flex items-center gap-2 font-medium"><Ban className="h-4 w-4" aria-hidden /> Online Payment <span className="bg-midnight px-2 py-0.5 text-[0.6rem] uppercase tracking-wider text-ivory">Unavailable</span></span><span className="text-sm text-muted">Not available until a genuine payment gateway is integrated.</span></span>
            </label>
          </div>
          <p className="mt-3 flex items-start gap-2 text-xs text-muted"><Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden /> We never collect card numbers, CVV, UPI PIN or banking passwords.</p>
        </fieldset>
      </div>

      <aside className="h-fit min-w-0 bg-white p-5 sm:p-8 lg:sticky lg:top-28" aria-label="Order summary">
        <h2 className="mb-5 text-3xl">Order Summary</h2>
        <ul className="divide-y divide-midnight/10">
          {lines.map((l) => (
            <li key={l.key} className="flex gap-3 py-4">
              <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-beige"><Image src={l.product.images[0]} alt="" fill sizes="64px" className="object-cover" /></div>
              <div className="min-w-0 flex-1 text-sm">
                <p className="break-words font-medium">{l.product.name}</p>
                <p className="text-xs text-muted">ID: {l.product.id}</p>
                <p className="text-xs text-muted">Size {l.size} · {l.color} · Qty {l.qty}</p>
                <p className="mt-1 text-xs text-muted">{formatINR(l.product.price)} each</p>
              </div>
              <p className="shrink-0 text-sm font-semibold">{formatINR(l.lineTotal)}</p>
            </li>
          ))}
        </ul>
        <div className="mt-4 border-t border-midnight/15 pt-4"><OrderTotals subtotal={totals.subtotal} shipping={totals.shipping} total={totals.total} /></div>
        <button type="submit" disabled={placing} className={`${btnWhatsApp} mt-6 w-full`}>
          {placing ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <WhatsAppIcon className="h-4 w-4" />} Place Order via WhatsApp
        </button>
        <p className="mt-3 text-xs leading-relaxed text-muted">WhatsApp will open with your order summary pre-filled. You must press Send there. Nothing is sent automatically.</p>
        <div className="mt-4 flex flex-col gap-2 text-sm">
          <a href={whatsappLink(GENERAL_ENQUIRY_MESSAGE)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4"><MessageCircle className="h-4 w-4" aria-hidden /> Questions? Chat on WhatsApp</a>
          <a href={PHONE_TEL} className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4"><Phone className="h-4 w-4" aria-hidden /> Call {PHONE_DISPLAY}</a>
        </div>
      </aside>
    </form>
  );
}
