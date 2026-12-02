import { PRODUCTS, type Product } from "@/data/products";

export const PRICE_BUCKETS = [
  { id: "u1500", label: "Under ₹1,500", min: 0, max: 1499 },
  { id: "1500-3000", label: "₹1,500 – ₹3,000", min: 1500, max: 3000 },
  { id: "3000-5000", label: "₹3,000 – ₹5,000", min: 3001, max: 5000 },
  { id: "o5000", label: "Above ₹5,000", min: 5001, max: Infinity },
];

export const SORT_OPTIONS = [
  { id: "featured", label: "Featured" },
  { id: "newest", label: "Newest" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
];

export interface Filters {
  q: string;
  category: string;
  gender: string;
  price: string;
  size: string;
  color: string;
  onlyNew: boolean;
  onlyBest: boolean;
  sort: string;
}

function haystack(p: Product) {
  return [p.name, p.category, p.gender, p.id, ...p.tags, ...p.colors.map((c) => c.name)].join(" ").toLowerCase();
}

export function searchProducts(query: string, list: Product[] = PRODUCTS) {
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!tokens.length) return list;
  return list.filter((p) => {
    const h = haystack(p);
    return tokens.every((t) => h.includes(t));
  });
}

export function applyFilters(list: Product[], f: Filters) {
  let out = searchProducts(f.q, list);
  if (f.category) out = out.filter((p) => p.categorySlug === f.category);
  if (f.gender) out = out.filter((p) => p.gender === f.gender || p.gender === "unisex");
  if (f.price) {
    const b = PRICE_BUCKETS.find((x) => x.id === f.price);
    if (b) out = out.filter((p) => p.price >= b.min && p.price <= b.max);
  }
  if (f.size) out = out.filter((p) => p.sizes.includes(f.size));
  if (f.color) out = out.filter((p) => p.colors.some((c) => c.name === f.color));
  if (f.onlyNew) out = out.filter((p) => p.isNew);
  if (f.onlyBest) out = out.filter((p) => p.bestSeller);

  const sorted = [...out];
  switch (f.sort) {
    case "newest":
      sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.addedOn.localeCompare(a.addedOn));
      break;
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    default:
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
  }
  return sorted;
}

export const ALL_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "26", "28", "30", "32", "34", "36", "One Size"];
export const ALL_COLORS = Array.from(
  new Map(PRODUCTS.flatMap((p) => p.colors).map((c) => [c.name, c])).values(),
).sort((a, b) => a.name.localeCompare(b.name));
