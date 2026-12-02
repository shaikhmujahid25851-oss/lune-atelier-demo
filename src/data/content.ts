import { pexels } from "@/lib/utils";
import { CATEGORIES, PRODUCTS, type Category, type Product } from "./products";
import { slugify } from "@/lib/utils";

export interface Collection {
  slug: string;
  title: string;
  blurb: string;
  image: string;
  match: (p: Product) => boolean;
}

export const COLLECTIONS: Collection[] = [
  { slug: "new-arrivals", title: "New Arrivals", blurb: "The latest pieces to join the atelier.", image: pexels(33714925), match: (p) => p.isNew },
  { slug: "everyday-essentials", title: "Everyday Essentials", blurb: "Quiet staples for effortless daily dressing.", image: pexels(4066288), match: (p) => p.collections.includes("everyday-essentials") },
  { slug: "modern-classics", title: "Modern Classics", blurb: "Timeless tailoring, reimagined for now.", image: pexels(987577), match: (p) => p.collections.includes("modern-classics") },
  { slug: "statement-pieces", title: "Statement Pieces", blurb: "Bold silhouettes made to be remembered.", image: pexels(34160661), match: (p) => p.collections.includes("statement-pieces") },
  { slug: "casual-collection", title: "Casual Collection", blurb: "Relaxed, easy and always put-together.", image: pexels(19110954), match: (p) => p.collections.includes("casual-collection") },
  { slug: "seasonal-edit", title: "Seasonal Edit", blurb: "A curated edit for the season ahead.", image: pexels(32218300), match: (p) => p.collections.includes("seasonal-edit") },
];

export function getCollection(slug: string) {
  return COLLECTIONS.find((c) => c.slug === slug);
}
export function productsInCollection(c: Collection) {
  return PRODUCTS.filter(c.match);
}

export const CATEGORY_IMAGES: Record<Category, string> = {
  "T-Shirts": pexels(9558583),
  Shirts: pexels(775771),
  Tops: pexels(20480963),
  Dresses: pexels(29124227),
  Jeans: pexels(19238454),
  Trousers: pexels(14408067),
  Jackets: pexels(26826701),
  Sweatshirts: pexels(25745268),
  "Co-ord Sets": pexels(987577),
  Accessories: pexels(30519993),
};

export const CATEGORY_LIST = CATEGORIES.map((name) => ({
  name,
  slug: slugify(name),
  image: CATEGORY_IMAGES[name],
}));

export function getCategoryBySlug(slug: string) {
  return CATEGORY_LIST.find((c) => c.slug === slug);
}

export const SHOWCASE_CATEGORIES = ["Tops", "Shirts", "T-Shirts", "Dresses", "Trousers", "Jeans", "Jackets", "Accessories"].map(
  (n) => CATEGORY_LIST.find((c) => c.name === n)!,
);

export const REVIEWS = [
  { name: "Aanya S.", city: "Mumbai", rating: 5, title: "Lovely drape", text: "The slip dress falls beautifully and feels far more premium than the price suggests." },
  { name: "Rohan M.", city: "Bengaluru", rating: 5, title: "My new favourite shirt", text: "Crisp Oxford, perfect sleeve length. Easy to dress up or down." },
  { name: "Meera K.", city: "Delhi", rating: 4, title: "Great everyday basics", text: "The heavyweight tee holds its shape beautifully. Would love more colours." },
  { name: "Kabir D.", city: "Pune", rating: 5, title: "Effortless style", text: "The trucker jacket has become my go-to layer for every season." },
  { name: "Ishita R.", city: "Jaipur", rating: 5, title: "Elegant and comfortable", text: "The linen co-ord set is a dream for travel — polished and breathable." },
  { name: "Neil P.", city: "Kolkata", rating: 4, title: "Thoughtful details", text: "Beautiful finishing on the chinos. Sizing felt true to the guide." },
];

export const FAQS = [
  { q: "How do I place an order?", a: "Add products to your bag, go to checkout and fill in your delivery details. When you press “Place Order”, WhatsApp opens with a pre-filled order message addressed to LUNE ATELIER. You then review and press Send in WhatsApp." },
  { q: "Is my order confirmed once WhatsApp opens?", a: "No. Your order is only a request until you send the message and the store reviews and accepts it. Nothing is confirmed automatically." },
  { q: "Do you accept online payments?", a: "Not at the moment. Online payment is shown as unavailable until a genuine payment gateway is integrated. Cash on Delivery is shown as an illustrative option only. We never ask for card numbers, CVV, UPI PIN or banking passwords." },
  { q: "Are the products and prices real?", a: "This website is a NEXORA portfolio demonstration. Products, prices, stock levels and reviews are fictional and for illustration only." },
  { q: "How long will delivery take?", a: "Delivery estimates on this site are illustrative placeholders. Real delivery timelines will be confirmed by the store when it reviews your order." },
  { q: "Can I exchange or return an item?", a: "Sample return and exchange conditions are described on our Returns page. They are placeholders until the business owner verifies them." },
  { q: "How do I choose my size?", a: "Visit our Size Guide for measurement charts and a how-to-measure guide. Sizes are approximate in this demo." },
  { q: "How can I contact the store?", a: "Use the WhatsApp button, call +91 82874 42290, or visit the Contact page. The contact form is demo-only." },
];

export const SOCIALS = ["Instagram", "Facebook", "Pinterest"] as const;
