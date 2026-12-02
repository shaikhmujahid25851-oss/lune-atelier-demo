import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { PRODUCTS } from "@/data/products";
import { COLLECTIONS, CATEGORY_LIST } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/shop", "/new-arrivals", "/women", "/men", "/categories", "/collections", "/about", "/size-guide", "/cart", "/wishlist", "/checkout", "/order-instructions", "/contact", "/faq", "/shipping", "/returns", "/privacy", "/terms"];
  const now = new Date();
  return [
    ...staticRoutes.map((r) => ({ url: `${SITE_URL}${r}`, lastModified: now, priority: r === "" ? 1 : 0.7 })),
    ...COLLECTIONS.map((c) => ({ url: `${SITE_URL}/collections/${c.slug}`, lastModified: now, priority: 0.6 })),
    ...CATEGORY_LIST.map((c) => ({ url: `${SITE_URL}/categories/${c.slug}`, lastModified: now, priority: 0.6 })),
    ...PRODUCTS.map((p) => ({ url: `${SITE_URL}/product/${p.slug}`, lastModified: now, priority: 0.8 })),
  ];
}
