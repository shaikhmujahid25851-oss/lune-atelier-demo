"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { getProductById, PRODUCTS, type Product } from "@/data/products";
import { computeTotals, detailLines, lineKey, maxQtyFor, sanitiseStoredCart, type CartLine, type DetailedLine } from "@/lib/cart";
import QuickView from "@/components/products/QuickView";

type ToastType = "success" | "error" | "info";
interface ToastItem { id: number; message: string; type: ToastType }

interface AddResult { ok: boolean; message: string }

interface StoreContextValue {
  hydrated: boolean;
  lines: DetailedLine[];
  totals: { subtotal: number; itemCount: number; shipping: number; total: number };
  addToCart: (productId: string, size: string, color: string, qty: number) => AddResult;
  removeLine: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  changeVariant: (key: string, change: { size?: string; color?: string }) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  isWished: (id: string) => boolean;
  toast: (message: string, type?: ToastType) => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  quickViewProduct: Product | null;
}

const StoreContext = createContext<StoreContextValue | null>(null);
const CART_KEY = "lune-atelier-cart-v1";
const WISH_KEY = "lune-atelier-wishlist-v1";

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}

export default function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const toastId = useRef(0);

  // Hydrate from localStorage once on the client.
  useEffect(() => {
    try {
      const c = localStorage.getItem(CART_KEY);
      if (c) setCart(sanitiseStoredCart(JSON.parse(c)));
      const w = localStorage.getItem(WISH_KEY);
      if (w) {
        const parsed = JSON.parse(w);
        if (Array.isArray(parsed)) setWishlist(parsed.filter((id) => typeof id === "string" && PRODUCTS.some((p) => p.id === id)));
      }
    } catch {
      /* ignore corrupted storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
    } catch {
      /* storage unavailable */
    }
  }, [cart, wishlist, hydrated]);

  // Keep carts in sync across tabs.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === CART_KEY && e.newValue) {
        try { setCart(sanitiseStoredCart(JSON.parse(e.newValue))); } catch { /* ignore */ }
      }
      if (e.key === WISH_KEY && e.newValue) {
        try { setWishlist(JSON.parse(e.newValue)); } catch { /* ignore */ }
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toast = useCallback((message: string, type: ToastType = "success") => {
    const id = ++toastId.current;
    setToasts((t) => [...t.slice(-2), { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3800);
  }, []);

  const addToCart = useCallback<StoreContextValue["addToCart"]>(
    (productId, size, color, qty) => {
      const product = getProductById(productId);
      if (!product) return { ok: false, message: "This product could not be found." };
      if (product.stock === 0) return { ok: false, message: "Sorry, this item is currently sold out." };
      if (!product.sizes.includes(size)) return { ok: false, message: "Please select a valid size." };
      if (!product.colors.some((c) => c.name === color)) return { ok: false, message: "Please select a valid colour." };
      if (!Number.isInteger(qty) || qty < 1) return { ok: false, message: "Please choose a valid quantity." };

      const inCartForProduct = cart.filter((l) => l.productId === productId).reduce((s, l) => s + l.qty, 0);
      const cap = maxQtyFor(product);
      if (inCartForProduct + qty > cap) {
        const left = Math.max(cap - inCartForProduct, 0);
        return {
          ok: false,
          message: left === 0 ? `You already have the maximum available (${cap}) of this item in your bag.` : `Only ${left} more available of this item.`,
        };
      }
      const key = lineKey({ productId, size, color });
      setCart((prev) => {
        const exists = prev.find((l) => lineKey(l) === key);
        if (exists) return prev.map((l) => (lineKey(l) === key ? { ...l, qty: l.qty + qty } : l));
        return [...prev, { productId, size, color, qty }];
      });
      return { ok: true, message: `${product.name} added to your bag.` };
    },
    [cart],
  );

  const removeLine = useCallback((key: string) => {
    setCart((prev) => prev.filter((l) => lineKey(l) !== key));
  }, []);

  const setQty = useCallback(
    (key: string, qty: number) => {
      const line = cart.find((l) => lineKey(l) === key);
      if (!line) return;
      const product = getProductById(line.productId);
      if (!product) return;
      const others = cart.filter((l) => l.productId === line.productId && lineKey(l) !== key).reduce((s, l) => s + l.qty, 0);
      const cap = maxQtyFor(product) - others;
      if (qty < 1) return;
      if (qty > cap) {
        toast(`Only ${cap} available in demo stock for this item.`, "error");
        return;
      }
      setCart((prev) => prev.map((l) => (lineKey(l) === key ? { ...l, qty } : l)));
    },
    [cart, toast],
  );

  const changeVariant = useCallback(
    (key: string, change: { size?: string; color?: string }) => {
      const line = cart.find((l) => lineKey(l) === key);
      if (!line) return;
      const next = { ...line, ...change };
      const nextKey = lineKey(next);
      if (nextKey === key) return;
      setCart((prev) => {
        const existing = prev.find((l) => lineKey(l) === nextKey);
        const product = getProductById(line.productId);
        const cap = product ? maxQtyFor(product) : line.qty;
        if (existing) {
          const merged = Math.min(existing.qty + line.qty, cap);
          return prev
            .filter((l) => lineKey(l) !== key)
            .map((l) => (lineKey(l) === nextKey ? { ...l, qty: merged } : l));
        }
        return prev.map((l) => (lineKey(l) === key ? next : l));
      });
    },
    [cart],
  );

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (id: string) => {
      const product = getProductById(id);
      setWishlist((prev) => {
        const has = prev.includes(id);
        return has ? prev.filter((x) => x !== id) : [...prev, id];
      });
      if (product) {
        toast(wishlist.includes(id) ? `${product.name} removed from wishlist.` : `${product.name} saved to wishlist.`, "info");
      }
    },
    [toast, wishlist],
  );

  const lines = useMemo(() => detailLines(cart), [cart]);
  const totals = useMemo(() => computeTotals(lines), [lines]);

  const value: StoreContextValue = {
    hydrated,
    lines,
    totals,
    addToCart,
    removeLine,
    setQty,
    changeVariant,
    clearCart,
    wishlist,
    toggleWishlist,
    isWished: (id) => wishlist.includes(id),
    toast,
    openQuickView: setQuickViewProduct,
    closeQuickView: () => setQuickViewProduct(null),
    quickViewProduct,
  };

  return (
    <StoreContext.Provider value={value}>
      {children}
      <QuickView />
      <div
        className="pointer-events-none fixed inset-x-0 top-20 z-[90] flex flex-col items-center gap-2 px-4"
        aria-live="polite"
        aria-atomic="false"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className="pointer-events-auto flex w-full max-w-sm animate-fade-in items-start gap-3 border border-champagne/60 bg-midnight px-4 py-3 text-sm text-ivory shadow-xl"
          >
            {t.type === "success" ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-champagne" aria-hidden /> : t.type === "error" ? <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" aria-hidden /> : <Info className="mt-0.5 h-4 w-4 shrink-0 text-champagne" aria-hidden />}
            <p className="min-w-0 flex-1 break-words">{t.message}</p>
            <button
              type="button"
              onClick={() => setToasts((x) => x.filter((i) => i.id !== t.id))}
              className="shrink-0 text-ivory/70 hover:text-ivory"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </StoreContext.Provider>
  );
}
