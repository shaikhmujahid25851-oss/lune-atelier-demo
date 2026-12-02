import type { DetailedLine } from "./cart";
import { whatsappLink } from "./constants";

export interface CustomerDetails {
  name: string;
  mobile: string;
  email: string;
  house: string;
  street: string;
  city: string;
  state: string;
  pin: string;
  instructions: string;
}

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export function buildOrderMessage(
  customer: CustomerDetails,
  lines: DetailedLine[],
  totals: { subtotal: number; shipping: number; total: number },
  paymentPreference: string,
) {
  const items = lines
    .map(
      (l) =>
        `${l.product.name}\nProduct ID: ${l.product.id}\nSize: ${l.size}\nColour: ${l.color}\nQuantity: ${l.qty}\nPrice: ${inr(l.product.price)}${l.qty > 1 ? ` each (${inr(l.lineTotal)} total)` : ""}`,
    )
    .join("\n\n");

  const parts = [
    "NEW ORDER — LUNE ATELIER",
    "",
    `Customer Name: ${customer.name}`,
    `Customer Phone: ${customer.mobile}`,
    `Email: ${customer.email}`,
    "",
    "DELIVERY ADDRESS:",
    `${customer.house}, ${customer.street}`,
    `${customer.city}, ${customer.state}, ${customer.pin}`,
  ];
  if (customer.instructions.trim()) parts.push(`Delivery Instructions: ${customer.instructions.trim()}`);
  parts.push(
    "",
    "ORDER ITEMS:",
    items,
    "",
    `SUBTOTAL: ${inr(totals.subtotal)}`,
    `SHIPPING: ${inr(totals.shipping)} (estimate)`,
    `TOTAL: ${inr(totals.total)}`,
    "",
    `Payment Preference: ${paymentPreference}`,
    "",
    "Please review this order and confirm availability.",
  );
  return parts.join("\n");
}

export function orderWhatsAppUrl(message: string) {
  return whatsappLink(message);
}

export interface ValidationErrors {
  [field: string]: string | undefined;
}

export function normaliseMobile(raw: string) {
  const digits = raw.replace(/[\s\-()]/g, "");
  return digits.replace(/^(\+91|91|0)(?=\d{10}$)/, "");
}

export function validateCustomer(c: CustomerDetails): ValidationErrors {
  const e: ValidationErrors = {};
  if (c.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^[6-9]\d{9}$/.test(normaliseMobile(c.mobile))) e.mobile = "Enter a valid 10-digit Indian mobile number (starts with 6–9).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.email.trim())) e.email = "Enter a valid email address.";
  if (!c.house.trim()) e.house = "Please enter your house / flat number.";
  if (c.street.trim().length < 3) e.street = "Please enter your street / area.";
  if (c.city.trim().length < 2) e.city = "Please enter your city.";
  if (!c.state) e.state = "Please select your state.";
  if (!/^[1-9]\d{5}$/.test(c.pin.trim())) e.pin = "Enter a valid 6-digit PIN code.";
  return e;
}

export async function copyText(text: string) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to legacy copy */
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}
