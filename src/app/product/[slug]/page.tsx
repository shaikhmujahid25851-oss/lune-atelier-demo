import Link from "next/link";
import { notFound } from "next/navigation";
import { RefreshCw, Truck } from "lucide-react";
import { PRODUCTS, getProduct, getRelated } from "@/data/products";
import ProductGallery from "@/components/products/ProductGallery";
import ProductPurchase from "@/components/products/ProductPurchase";
import ProductGrid from "@/components/products/ProductGrid";
import WishlistLink from "@/components/products/WishlistHeart";
import { DemoNotice, Price } from "@/components/ui/Bits";
import { container } from "@/components/ui/styles";
import { discountPercent } from "@/lib/utils";
import { pageMeta } from "@/lib/meta";
import { SHIPPING_RULES } from "@/lib/constants";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return pageMeta(p.name, `${p.description} ₹${p.price.toLocaleString("en-IN")} — demo product at LUNE ATELIER.`, `/product/${slug}`, `${p.images[0]}?auto=compress&cs=tinysrgb&w=1200`);
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const discount = discountPercent(product.price, product.originalPrice);
  const related = getRelated(product, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.id,
    image: product.images,
    brand: { "@type": "Brand", name: "LUNE ATELIER" },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.price,
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className={`${container} py-6 sm:py-10`}>
        <nav aria-label="Breadcrumb" className="mb-6 text-[0.7rem] uppercase tracking-[0.18em] text-muted">
          <ol className="flex flex-wrap gap-x-2 gap-y-1">
            <li><Link href="/" className="hover:text-midnight">Home</Link> /</li>
            <li><Link href="/shop" className="hover:text-midnight">Shop</Link> /</li>
            <li><Link href={`/categories/${product.categorySlug}`} className="hover:text-midnight">{product.category}</Link> /</li>
            <li aria-current="page" className="text-midnight">{product.name}</li>
          </ol>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <ProductGallery images={product.images} name={product.name} />
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-[0.25em] text-champagne-dark">{product.category} · {product.gender === "unisex" ? "Unisex" : product.gender === "women" ? "Women" : "Men"}</p>
            <h1 className="mt-2 break-words text-4xl leading-tight sm:text-5xl">{product.name}</h1>
            <p className="mt-1 text-xs text-muted">Product ID: {product.id}</p>
            <div className="mt-4"><Price price={product.price} original={product.originalPrice} discount={discount} size="lg" /></div>
            {discount > 0 && product.originalPrice && (
              <p className="mt-1 text-sm text-[#8a3b2c]">You save ₹{(product.originalPrice - product.price).toLocaleString("en-IN")} ({discount}% off)</p>
            )}
            <p className="mt-5 leading-relaxed text-muted">{product.description}</p>
            <div className="mt-7 border-t border-midnight/10 pt-7"><ProductPurchase product={product} /></div>

            <div className="mt-8 divide-y divide-midnight/10 border-y border-midnight/10">
              <details className="group py-4" open>
                <summary className="flex min-h-11 cursor-pointer items-center justify-between text-xs font-semibold uppercase tracking-[0.18em]">Product Details <span className="text-lg group-open:rotate-45 transition-transform" aria-hidden>+</span></summary>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-muted">
                  {product.details.map((d) => <li key={d}>{d}</li>)}
                  <li>Tags: {product.tags.join(", ")}</li>
                </ul>
              </details>
              <details className="group py-4">
                <summary className="flex min-h-11 cursor-pointer items-center justify-between text-xs font-semibold uppercase tracking-[0.18em]">Shipping &amp; Returns <span className="text-lg group-open:rotate-45 transition-transform" aria-hidden>+</span></summary>
                <div className="mt-2 space-y-3 text-sm text-muted">
                  <p className="flex gap-2"><Truck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> Sample policy: free shipping above ₹{SHIPPING_RULES.freeAbove.toLocaleString("en-IN")}, otherwise an estimated ₹{SHIPPING_RULES.flatRate} flat rate. Delivery timelines are confirmed by the store.</p>
                  <p className="flex gap-2"><RefreshCw className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> Sample returns &amp; exchanges policy — see our <Link href="/returns" className="underline">Returns page</Link>. Placeholder until verified by the business owner.</p>
                </div>
              </details>
            </div>
            <div className="mt-5"><DemoNotice>Demo product — fictional item with illustrative price and stock. Orders are sent as WhatsApp requests and are not confirmed until the store accepts them.</DemoNotice></div>
            <div className="mt-4"><WishlistLink /></div>
          </div>
        </div>

        <section className="mt-20" aria-labelledby="related-title">
          <h2 id="related-title" className="mb-8 text-center text-3xl sm:text-4xl">You May Also Like</h2>
          <ProductGrid products={related} />
        </section>
      </div>
    </>
  );
}
