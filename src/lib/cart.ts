import { getProductById, type Product } from "@/data/products";
import { MAX_QTY_PER_ITEM, SHIPPING_RULES } from "./constants";

export interface CartLine {
  productId: string;
  size: string;
  color: string;
  qty: number;
}

export interface DetailedLine extends CartLine {
  key: string;
  product: Product;
  lineTotal: number;
}

export const lineKey = (l: Pick<CartLine, "productId" | "size" | "color">) =>
  `${l.productId}|${l.size}|${l.color}`;

export function maxQtyFor(product: Product) {
  return Math.min(product.stock, MAX_QTY_PER_ITEM);
}

export function detailLines(lines: CartLine[]): DetailedLine[] {
  const out: DetailedLine[] = [];
  for (const l of lines) {
    const product = getProductById(l.productId);
    if (!product) continue;
    out.push({ ...l, key: lineKey(l), product, lineTotal: product.price * l.qty });
  }
  return out;
}

export function computeTotals(lines: DetailedLine[]) {
  const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);
  const itemCount = lines.reduce((s, l) => s + l.qty, 0);
  const shipping = lines.length === 0 || subtotal >= SHIPPING_RULES.freeAbove ? 0 : SHIPPING_RULES.flatRate;
  return { subtotal, itemCount, shipping, total: subtotal + shipping };
}

/** Validate and sanitise lines read from localStorage. */
export function sanitiseStoredCart(raw: unknown): CartLine[] {
  if (!Array.isArray(raw)) return [];
  const result: CartLine[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const { productId, size, color, qty } = item as Record<string, unknown>;
    if (typeof productId !== "string" || typeof size !== "string" || typeof color !== "string") continue;
    const product = getProductById(productId);
    if (!product || product.stock === 0) continue;
    if (!product.sizes.includes(size) || !product.colors.some((c) => c.name === color)) continue;
    const q = Math.max(1, Math.min(Math.floor(Number(qty)) || 1, maxQtyFor(product)));
    result.push({ productId, size, color, qty: q });
  }
  return result;
}
