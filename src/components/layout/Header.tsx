"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User, X, ArrowRight } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { useStore } from "@/components/providers/StoreProvider";
import { GENERAL_ENQUIRY_MESSAGE, NAV_LINKS, whatsappLink } from "@/lib/constants";
import { searchProducts } from "@/lib/search";
import { CATEGORY_LIST } from "@/data/content";
import { cn, formatINR } from "@/lib/utils";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { lines, totals, wishlist, toast } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const cartCount = totals.itemCount;
  void lines;

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

  useEffect(() => {
    if (!menuOpen && !searchOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const suggestions = useMemo(() => (query.trim().length >= 2 ? searchProducts(query).slice(0, 5) : []), [query]);
  const categorySuggestions = useMemo(
    () => (query.trim().length >= 2 ? CATEGORY_LIST.filter((c) => c.name.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 3) : []),
    [query],
  );

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!q) {
      toast("Type a product, category or keyword to search.", "info");
      return;
    }
    setSearchOpen(false);
    router.push(`/shop?q=${encodeURIComponent(q)}`);
  }

  const closeAll = () => {
    setMenuOpen(false);
    setSearchOpen(false);
  };

  const iconBtn = "relative flex h-10 w-10 shrink-0 items-center justify-center transition-colors hover:text-champagne-dark sm:h-11 sm:w-11";
  const badge = "absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-midnight px-1 text-[0.62rem] font-semibold text-ivory";

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-midnight/10 bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-2 px-3 sm:h-20 sm:px-6 lg:px-10">
          <div className="flex min-w-0 items-center gap-0.5 sm:gap-1">
            <button type="button" className={cn(iconBtn, "lg:hidden")} onClick={() => setMenuOpen(true)} aria-label="Open menu" aria-expanded={menuOpen} aria-controls="mobile-menu">
              <Menu className="h-6 w-6" />
            </button>
            <Logo />
          </div>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1 xl:gap-3">
              {NAV_LINKS.map((item) => {
                const children = "children" in item ? item.children : undefined;
                return (
                  <li key={item.label} className="group relative">
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      aria-haspopup={children ? "true" : undefined}
                      className={cn(
                        "relative flex items-center gap-1 px-3 py-6 text-[0.72rem] font-medium uppercase tracking-[0.18em] transition-colors hover:text-champagne-dark",
                        isActive(item.href) && "text-champagne-dark",
                      )}
                    >
                      {item.label}
                      {children && <ChevronDown className="h-3 w-3 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden />}
                      <span className={cn("absolute inset-x-3 bottom-4 h-px origin-left bg-champagne-dark transition-transform", isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")} />
                    </Link>
                    {children && (
                      <div className="invisible absolute left-0 top-full z-10 min-w-56 translate-y-2 border border-midnight/10 bg-ivory p-2 opacity-0 shadow-xl transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                        {children.map((c) => (
                          <Link key={c.href} href={c.href} className="block px-4 py-2.5 text-sm hover:bg-beige hover:text-champagne-dark">
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center">
            <a href={whatsappLink(GENERAL_ENQUIRY_MESSAGE)} target="_blank" rel="noopener noreferrer" className="mr-1 hidden h-10 items-center gap-2 border border-[#1f7a4d] px-3 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#1f7a4d] transition-colors hover:bg-[#1f7a4d] hover:text-white xl:flex" aria-label="Chat with LUNE ATELIER on WhatsApp">
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp
            </a>
            <button type="button" className={iconBtn} onClick={() => setSearchOpen(true)} aria-label="Search products">
              <Search className="h-5 w-5" />
            </button>
            <button type="button" className={cn(iconBtn, "hidden sm:flex")} onClick={() => toast("Customer accounts are not part of this demo.", "info")} aria-label="Account (demo placeholder)">
              <User className="h-5 w-5" />
            </button>
            <Link href="/wishlist" className={iconBtn} aria-label={`Wishlist, ${wishlist.length} items`}>
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && <span className={badge}>{wishlist.length}</span>}
            </Link>
            <Link href="/cart" className={iconBtn} aria-label={`Shopping bag, ${cartCount} items`}>
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && <span className={badge}>{cartCount}</span>}
            </Link>
          </div>
        </div>
      </header>

      {/* Search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Search">
          <button type="button" className="absolute inset-0 bg-midnight/60" onClick={() => setSearchOpen(false)} aria-label="Close search" tabIndex={-1} />
          <div className="relative max-h-[90vh] animate-fade-in overflow-y-auto bg-ivory shadow-2xl">
            <div className="mx-auto max-w-3xl px-4 py-5 sm:px-6 sm:py-8">
              <form onSubmit={submitSearch} role="search" className="flex items-center gap-2 border-b-2 border-midnight pb-2">
                <Search className="h-5 w-5 shrink-0" aria-hidden />
                <label htmlFor="site-search" className="sr-only">Search products, categories and keywords</label>
                <input
                  ref={searchRef}
                  id="site-search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search dresses, linen, denim…"
                  autoComplete="off"
                  className="min-h-11 min-w-0 flex-1 bg-transparent font-serif text-xl focus:outline-none sm:text-3xl"
                />
                <button type="button" onClick={() => setSearchOpen(false)} className="flex h-11 w-11 shrink-0 items-center justify-center" aria-label="Close search"><X className="h-5 w-5" /></button>
              </form>
              <div className="mt-5" aria-live="polite">
                {query.trim().length < 2 ? (
                  <div>
                    <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted">Popular searches</p>
                    <div className="flex flex-wrap gap-2">
                      {["Dress", "Linen", "Denim", "Blazer", "Tee", "Handbag"].map((t) => (
                        <button key={t} type="button" onClick={() => setQuery(t)} className="min-h-10 border border-midnight/25 px-4 text-sm hover:bg-midnight hover:text-ivory">{t}</button>
                      ))}
                    </div>
                  </div>
                ) : suggestions.length === 0 && categorySuggestions.length === 0 ? (
                  <p className="py-6 text-center text-muted">No results for “{query}”. Try another keyword or browse the <Link onClick={closeAll} href="/shop" className="underline">full collection</Link>.</p>
                ) : (
                  <div>
                    {categorySuggestions.length > 0 && (
                      <div className="mb-4 flex flex-wrap gap-2">
                        {categorySuggestions.map((c) => (
                          <Link key={c.slug} onClick={closeAll} href={`/categories/${c.slug}`} className="inline-flex min-h-10 items-center gap-2 bg-beige px-4 text-sm hover:bg-champagne/40">Category: {c.name} <ArrowRight className="h-3.5 w-3.5" /></Link>
                        ))}
                      </div>
                    )}
                    <ul className="divide-y divide-midnight/10">
                      {suggestions.map((p) => (
                        <li key={p.id}>
                          <Link onClick={closeAll} href={`/product/${p.slug}`} className="flex items-center justify-between gap-3 py-3 hover:text-champagne-dark">
                            <span className="min-w-0"><span className="block truncate font-medium">{p.name}</span><span className="text-xs text-muted">{p.category}</span></span>
                            <span className="shrink-0 text-sm">{formatINR(p.price)}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <button type="button" onClick={submitSearch} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] underline underline-offset-4">View all results <ArrowRight className="h-4 w-4" /></button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {menuOpen && (
        <div id="mobile-menu" className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" className="absolute inset-0 bg-midnight/60" onClick={() => setMenuOpen(false)} aria-label="Close menu" tabIndex={-1} />
          <div className="relative flex h-full w-[88%] max-w-sm animate-slide-in flex-col overflow-y-auto bg-ivory">
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-midnight/10 px-4">
              <Logo />
              <button type="button" onClick={() => setMenuOpen(false)} className="flex h-11 w-11 items-center justify-center" aria-label="Close menu"><X className="h-6 w-6" /></button>
            </div>
            <nav aria-label="Mobile" className="flex-1 px-4 py-4">
              <ul>
                {NAV_LINKS.map((item) => {
                  const children = "children" in item ? item.children : undefined;
                  const open = expanded === item.label;
                  return (
                    <li key={item.label} className="border-b border-midnight/10">
                      <div className="flex items-center justify-between">
                        <Link href={item.href} onClick={closeAll} aria-current={isActive(item.href) ? "page" : undefined} className={cn("flex min-h-12 flex-1 items-center font-serif text-2xl", isActive(item.href) && "text-champagne-dark")}>{item.label}</Link>
                        {children && (
                          <button type="button" onClick={() => setExpanded(open ? null : item.label)} aria-expanded={open} aria-label={`${open ? "Collapse" : "Expand"} ${item.label}`} className="flex h-12 w-12 items-center justify-center">
                            <ChevronDown className={cn("h-5 w-5 transition-transform", open && "rotate-180")} />
                          </button>
                        )}
                      </div>
                      {children && open && (
                        <ul className="pb-3 pl-3">
                          {children.map((c) => (
                            <li key={c.href}><Link href={c.href} onClick={closeAll} className="flex min-h-11 items-center text-sm text-muted hover:text-midnight">{c.label}</Link></li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="shrink-0 space-y-3 border-t border-midnight/10 p-4">
              <a href={whatsappLink(GENERAL_ENQUIRY_MESSAGE)} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 bg-[#1f7a4d] text-sm font-semibold uppercase tracking-[0.14em] text-white">
                <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
              </a>
              <div className="flex gap-3 text-sm">
                <Link href="/wishlist" onClick={closeAll} className="flex min-h-11 flex-1 items-center justify-center gap-2 border border-midnight/25"><Heart className="h-4 w-4" /> Wishlist ({wishlist.length})</Link>
                <Link href="/cart" onClick={closeAll} className="flex min-h-11 flex-1 items-center justify-center gap-2 border border-midnight/25"><ShoppingBag className="h-4 w-4" /> Bag ({cartCount})</Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
