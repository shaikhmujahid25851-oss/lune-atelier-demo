import { pexels, slugify } from "@/lib/utils";

export type Category =
  | "T-Shirts" | "Shirts" | "Tops" | "Dresses" | "Jeans" | "Trousers"
  | "Jackets" | "Sweatshirts" | "Co-ord Sets" | "Accessories";
export type Gender = "women" | "men" | "unisex";
export type StockStatus = "In Stock" | "Low Stock" | "Out of Stock";

export interface ProductColor { name: string; hex: string }

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: Category;
  categorySlug: string;
  gender: Gender;
  price: number;
  originalPrice?: number;
  images: string[];
  sizes: string[];
  colors: ProductColor[];
  /** Demo stock units — no real inventory system is connected. */
  stock: number;
  stockStatus: StockStatus;
  featured: boolean;
  isNew: boolean;
  bestSeller: boolean;
  tags: string[];
  collections: string[];
  details: string[];
  addedOn: string;
}

export const CATEGORIES: Category[] = [
  "T-Shirts", "Shirts", "Tops", "Dresses", "Jeans", "Trousers",
  "Jackets", "Sweatshirts", "Co-ord Sets", "Accessories",
];

const COLOR_MAP: Record<string, string> = {
  Black: "#171717", Ivory: "#F8F5EF", Beige: "#E9E1D6", Champagne: "#C5A77D", Navy: "#1F2A44",
  Olive: "#5B6044", Sage: "#9CAF98", Blush: "#E8C4C0", Rust: "#A4552E", Stone: "#B8B2A7",
  Indigo: "#2E4057", "Light Wash": "#A9BFD6", Grey: "#85817B", Burgundy: "#6B1F2A",
  Camel: "#B58A5A", White: "#FFFFFF", Emerald: "#1E5B4A", Ruby: "#9B1B30", Tan: "#C49A6C",
};

const SIZES = {
  apparel: ["XS", "S", "M", "L", "XL"],
  menApparel: ["S", "M", "L", "XL", "XXL"],
  waistW: ["26", "28", "30", "32", "34"],
  waistM: ["30", "32", "34", "36"],
  one: ["One Size"],
};

const DETAILS: Record<Category, string[]> = {
  "T-Shirts": ["Soft combed-cotton jersey (demo spec)", "Regular everyday fit", "Machine wash cold, tumble dry low", "Designed in-house by LUNE ATELIER (fictional)"],
  Shirts: ["Breathable woven fabric (demo spec)", "Mother-of-pearl style buttons", "Machine wash cold, iron on medium", "Designed in-house by LUNE ATELIER (fictional)"],
  Tops: ["Fluid, lightweight fabric (demo spec)", "Relaxed drape through the body", "Gentle wash, line dry", "Designed in-house by LUNE ATELIER (fictional)"],
  Dresses: ["Lined bodice, fluid skirt (demo spec)", "Hidden side zip", "Dry clean or gentle hand wash", "Designed in-house by LUNE ATELIER (fictional)"],
  Jeans: ["Rigid-to-soft cotton denim (demo spec)", "Five-pocket construction", "Wash inside out in cold water", "Designed in-house by LUNE ATELIER (fictional)"],
  Trousers: ["Crease-resistant blend (demo spec)", "Zip fly with hook closure", "Machine wash cold, press on low", "Designed in-house by LUNE ATELIER (fictional)"],
  Jackets: ["Structured outer shell (demo spec)", "Functional pockets", "Spot clean or dry clean", "Designed in-house by LUNE ATELIER (fictional)"],
  Sweatshirts: ["Brushed-back loopback knit (demo spec)", "Ribbed cuffs and hem", "Machine wash cold, dry flat", "Designed in-house by LUNE ATELIER (fictional)"],
  "Co-ord Sets": ["Two-piece matching set (demo spec)", "Sold together as shown", "Gentle wash, low iron", "Designed in-house by LUNE ATELIER (fictional)"],
  Accessories: ["Premium demo finish", "Sold as shown", "Wipe clean with a soft cloth", "Designed in-house by LUNE ATELIER (fictional)"],
};

interface Seed {
  id: string; name: string; cat: Category; g: Gender; price: number; orig?: number;
  img: [number, number]; sizes: keyof typeof SIZES; colors: string; stock: number;
  f?: boolean; n?: boolean; b?: boolean; tags: string; col: string; desc: string;
}

let counter = 0;
function build(s: Seed): Product {
  const i = counter++;
  const stockStatus: StockStatus = s.stock === 0 ? "Out of Stock" : s.stock <= 5 ? "Low Stock" : "In Stock";
  return {
    id: s.id,
    name: s.name,
    slug: slugify(s.name),
    description: s.desc,
    category: s.cat,
    categorySlug: slugify(s.cat),
    gender: s.g,
    price: s.price,
    originalPrice: s.orig,
    images: s.img.map(pexels),
    sizes: SIZES[s.sizes],
    colors: s.colors.split(",").map((c) => ({ name: c.trim(), hex: COLOR_MAP[c.trim()] ?? "#85817B" })),
    stock: s.stock,
    stockStatus,
    featured: !!s.f,
    isNew: !!s.n,
    bestSeller: !!s.b,
    tags: s.tags.split(",").map((t) => t.trim()),
    collections: s.col.split(",").map((c) => c.trim()).filter(Boolean),
    details: DETAILS[s.cat],
    addedOn: new Date(Date.UTC(2026, 2, 30 - i * 2)).toISOString(),
  };
}

const E = "everyday-essentials", M = "modern-classics", S = "statement-pieces", C = "casual-collection", Z = "seasonal-edit";

export const PRODUCTS: Product[] = [
  build({ id: "LA-TS-001", name: "Essential Crew Tee", cat: "T-Shirts", g: "unisex", price: 1290, orig: 1590, img: [4066288, 9775825], sizes: "apparel", colors: "White, Black, Stone", stock: 24, f: true, b: true, tags: "basics,cotton,everyday,tee,crew neck", col: `${E},${C}`, desc: "A softly structured crew-neck tee in combed cotton jersey. The quiet foundation of every LUNE ATELIER wardrobe." }),
  build({ id: "LA-TS-002", name: "Boxy Cotton Tee", cat: "T-Shirts", g: "women", price: 1490, img: [9558583, 9558761], sizes: "apparel", colors: "Black, Blush, Ivory", stock: 18, n: true, b: true, tags: "boxy,oversized,cotton,tee", col: `${E},${C}`, desc: "A cropped, boxy silhouette with a dropped shoulder for an easy, modern line." }),
  build({ id: "LA-TS-003", name: "Heavyweight Studio Tee", cat: "T-Shirts", g: "men", price: 1790, orig: 2190, img: [8187670, 30710033], sizes: "menApparel", colors: "White, Black, Olive", stock: 4, tags: "heavyweight,premium,tee,studio", col: `${E}`, desc: "Dense 240 GSM jersey (demo spec) with a clean collar that holds its shape wash after wash." }),
  build({ id: "LA-TS-004", name: "Linen Blend Tee", cat: "T-Shirts", g: "unisex", price: 1690, img: [18257675, 7319172], sizes: "apparel", colors: "Ivory, Sage, Camel", stock: 15, n: true, tags: "linen,summer,breathable,tee", col: `${C},${Z}`, desc: "A breathable linen-cotton tee with a subtle slub texture, made for warm days." }),
  build({ id: "LA-SH-005", name: "Classic Oxford Shirt", cat: "Shirts", g: "men", price: 2990, orig: 3790, img: [775771, 15869953], sizes: "menApparel", colors: "White, Light Wash, Navy", stock: 20, f: true, b: true, tags: "oxford,formal,smart casual,button-down,shirt", col: `${M}`, desc: "The wardrobe staple, refined: a button-down Oxford with a soft hand-feel and a tailored cut." }),
  build({ id: "LA-SH-006", name: "Resort Camp Collar Shirt", cat: "Shirts", g: "men", price: 2490, img: [2421356, 31526073], sizes: "menApparel", colors: "Ivory, Rust, Olive", stock: 12, n: true, b: true, tags: "camp collar,resort,summer,shirt", col: `${C},${Z}`, desc: "A relaxed camp-collar shirt with a fluid drape — equally at home on holiday or city weekends." }),
  build({ id: "LA-SH-007", name: "Denim Utility Shirt", cat: "Shirts", g: "men", price: 3290, img: [10004175, 775771], sizes: "menApparel", colors: "Indigo, Light Wash", stock: 9, tags: "denim,utility,shirt,workwear", col: `${C}`, desc: "Midweight denim with twin chest pockets and a softly washed finish." }),
  build({ id: "LA-SH-008", name: "Poplin Relaxed Shirt", cat: "Shirts", g: "women", price: 2790, orig: 3290, img: [17945059, 38898771], sizes: "apparel", colors: "White, Blush, Navy", stock: 16, f: true, tags: "poplin,relaxed,shirt,office,crisp", col: `${M}`, desc: "A crisp cotton poplin shirt cut in a generous, relaxed shape. Wear it open, tied or tucked." }),
  build({ id: "LA-TP-009", name: "Ribbed Knit Tank", cat: "Tops", g: "women", price: 1190, img: [20480963, 40225493], sizes: "apparel", colors: "Black, Ivory, Camel", stock: 30, b: true, tags: "ribbed,tank,knit,layering,basics", col: `${E}`, desc: "A close-fitting ribbed tank that layers beautifully or stands alone." }),
  build({ id: "LA-TP-010", name: "Satin Cami Top", cat: "Tops", g: "women", price: 1890, img: [33714925, 28863302], sizes: "apparel", colors: "Champagne, Black, Burgundy", stock: 11, n: true, f: true, tags: "satin,cami,evening,top", col: `${S}`, desc: "A fluid satin camisole with adjustable straps and a soft sheen." }),
  build({ id: "LA-TP-011", name: "Wrap Blouse", cat: "Tops", g: "women", price: 2390, orig: 2990, img: [10811922, 987577], sizes: "apparel", colors: "Ivory, Black, Sage", stock: 7, tags: "wrap,blouse,office,elegant", col: `${M}`, desc: "An elegant wrap-front blouse with softly gathered sleeves." }),
  build({ id: "LA-DR-012", name: "Midnight Slip Dress", cat: "Dresses", g: "women", price: 3990, orig: 4990, img: [29124227, 18123990], sizes: "apparel", colors: "Black, Champagne", stock: 8, f: true, b: true, n: true, tags: "slip,midi,evening,satin,dress", col: `${S}`, desc: "A bias-cut midi slip dress with a liquid drape. Minimal, sensual and endlessly wearable." }),
  build({ id: "LA-DR-013", name: "Garden Sundress", cat: "Dresses", g: "women", price: 3290, img: [6181955, 8576047], sizes: "apparel", colors: "Ivory, Rust, Sage", stock: 14, n: true, tags: "sundress,summer,day,dress,cotton", col: `${C},${Z}`, desc: "A light cotton sundress with a gently flared skirt and delicate shoulder ties." }),
  build({ id: "LA-DR-014", name: "Emerald Midi Dress", cat: "Dresses", g: "women", price: 4490, img: [8989492, 32218300], sizes: "apparel", colors: "Emerald, Black", stock: 5, f: true, tags: "midi,emerald,occasion,dress,statement", col: `${S},${Z}`, desc: "A statement midi in deep emerald with a fitted waist and sweeping skirt." }),
  build({ id: "LA-DR-015", name: "Pinstripe Shirt Dress", cat: "Dresses", g: "women", price: 3690, orig: 4290, img: [40529540, 31107352], sizes: "apparel", colors: "Navy, Grey", stock: 10, b: true, tags: "pinstripe,shirt dress,office,tailored,dress", col: `${M}`, desc: "Tailoring meets ease: a belted pinstripe shirt dress with a polished silhouette." }),
  build({ id: "LA-DR-016", name: "Ruby Evening Dress", cat: "Dresses", g: "women", price: 5490, img: [34160661, 34171256], sizes: "apparel", colors: "Ruby, Black", stock: 0, tags: "evening,ruby,occasion,gown,dress", col: `${S}`, desc: "A sculpted evening dress in rich ruby. (Shown as sold out to demonstrate stock states.)" }),
  build({ id: "LA-JN-017", name: "Straight Fit Indigo Jeans", cat: "Jeans", g: "men", price: 2990, orig: 3590, img: [30332011, 11434887], sizes: "waistM", colors: "Indigo, Black", stock: 22, b: true, f: true, tags: "straight,denim,indigo,jeans", col: `${E},${M}`, desc: "A true straight leg in rich indigo denim that fades beautifully with wear." }),
  build({ id: "LA-JN-018", name: "High-Rise Wide Leg Jeans", cat: "Jeans", g: "women", price: 3490, img: [19238454, 19238453], sizes: "waistW", colors: "Light Wash, Indigo", stock: 13, n: true, b: true, tags: "wide leg,high rise,denim,jeans", col: `${C},${S}`, desc: "A high-rise wide leg with a long, elongating line and a comfortable rigid-to-soft denim." }),
  build({ id: "LA-JN-019", name: "Relaxed Mom Jeans", cat: "Jeans", g: "women", price: 2890, orig: 3490, img: [19110954, 26826701], sizes: "waistW", colors: "Light Wash, Grey", stock: 17, tags: "mom jeans,relaxed,denim,jeans,vintage", col: `${C}`, desc: "A nostalgic relaxed fit with a tapered leg and a naturally lived-in wash." }),
  build({ id: "LA-TR-020", name: "Tailored Pleat Trousers", cat: "Trousers", g: "women", price: 3190, img: [14408067, 987577], sizes: "apparel", colors: "Black, Camel, Grey", stock: 12, f: true, tags: "tailored,pleated,office,trousers", col: `${M}`, desc: "Wide-cut pleated trousers with a high waist and a fluid, floor-skimming fall." }),
  build({ id: "LA-TR-021", name: "Wide Leg Linen Trousers", cat: "Trousers", g: "women", price: 2690, orig: 3190, img: [38898771, 14408067], sizes: "apparel", colors: "Ivory, Sage, Beige", stock: 3, n: true, tags: "linen,wide leg,summer,trousers", col: `${C},${Z}`, desc: "Airy linen-blend trousers with an elasticated back waist for all-day comfort." }),
  build({ id: "LA-TR-022", name: "Slim Chino Trousers", cat: "Trousers", g: "men", price: 2490, img: [30045518, 7828880], sizes: "waistM", colors: "Beige, Navy, Olive", stock: 19, b: true, tags: "chino,slim,smart casual,trousers", col: `${E},${M}`, desc: "A modern slim chino in stretch cotton twill — smart enough for work, easy enough for weekends." }),
  build({ id: "LA-JK-023", name: "Denim Trucker Jacket", cat: "Jackets", g: "unisex", price: 4290, orig: 4990, img: [13103266, 39598425], sizes: "apparel", colors: "Indigo, Light Wash", stock: 9, f: true, b: true, tags: "denim,trucker,jacket,layering", col: `${C},${M}`, desc: "The timeless trucker, reworked in softly washed denim with a cleaner, more modern proportion." }),
  build({ id: "LA-JK-024", name: "Oversized Wool-Blend Blazer", cat: "Jackets", g: "women", price: 6490, orig: 7990, img: [38898771, 987577], sizes: "apparel", colors: "Black, Camel, Grey", stock: 6, f: true, n: true, tags: "blazer,oversized,tailoring,wool,jacket", col: `${M},${S}`, desc: "A generously cut blazer in a wool-blend suiting with sharp shoulders and a fluid body." }),
  build({ id: "LA-JK-025", name: "Utility Field Jacket", cat: "Jackets", g: "men", price: 5290, img: [5010342, 6461703], sizes: "menApparel", colors: "Olive, Tan, Black", stock: 8, tags: "utility,field,jacket,outerwear,pockets", col: `${S},${Z}`, desc: "A four-pocket field jacket in a tightly woven cotton blend, built for transitional weather." }),
  build({ id: "LA-JK-026", name: "Cropped Denim Jacket", cat: "Jackets", g: "women", price: 3790, img: [26826701, 18597716], sizes: "apparel", colors: "Light Wash, Black", stock: 14, tags: "cropped,denim,jacket,layering", col: `${C}`, desc: "A cropped denim jacket that sits on the waist — a perfect partner to high-rise silhouettes." }),
  build({ id: "LA-SW-027", name: "Essential Crew Sweatshirt", cat: "Sweatshirts", g: "unisex", price: 2590, orig: 2990, img: [25745268, 6461703], sizes: "apparel", colors: "Grey, Black, Ivory", stock: 21, b: true, tags: "sweatshirt,crew,loopback,cosy,basics", col: `${E},${C}`, desc: "A brushed-back loopback crew sweatshirt with a relaxed, slightly cropped body." }),
  build({ id: "LA-SW-028", name: "Merino-Blend Roll Neck", cat: "Sweatshirts", g: "men", price: 3890, img: [7828880, 30045518], sizes: "menApparel", colors: "Black, Camel, Navy", stock: 5, n: true, tags: "roll neck,knit,merino,turtleneck,winter", col: `${M},${Z}`, desc: "A fine-gauge roll neck with a soft merino-blend hand. Layer under blazers or wear alone." }),
  build({ id: "LA-CO-029", name: "Linen Co-ord Set", cat: "Co-ord Sets", g: "women", price: 4890, orig: 5990, img: [987577, 14408067], sizes: "apparel", colors: "Ivory, Sage, Beige", stock: 10, f: true, b: true, tags: "linen,co-ord,set,matching,summer", col: `${S},${Z}`, desc: "A matching linen shirt and wide-leg trouser set — effortless dressing in a single decision." }),
  build({ id: "LA-CO-030", name: "Knit Lounge Co-ord", cat: "Co-ord Sets", g: "women", price: 4290, img: [10811922, 20480963], sizes: "apparel", colors: "Beige, Black, Blush", stock: 13, n: true, tags: "knit,lounge,co-ord,set,cosy", col: `${E},${C}`, desc: "A soft ribbed knit top and trouser set for travel days and slow weekends." }),
  build({ id: "LA-CO-031", name: "Tailored Blazer Set", cat: "Co-ord Sets", g: "women", price: 7290, orig: 8990, img: [38898771, 17945059], sizes: "apparel", colors: "Black, Navy", stock: 4, tags: "blazer,tailored,set,suit,office", col: `${M}`, desc: "A sharply tailored blazer and trouser pairing with a modern, relaxed attitude." }),
  build({ id: "LA-AC-032", name: "Leather Mini Handbag", cat: "Accessories", g: "women", price: 4990, img: [30519993, 21897146], sizes: "one", colors: "Black, Blush, Tan", stock: 7, f: true, b: true, tags: "handbag,bag,leather,mini,accessory", col: `${S}`, desc: "A compact structured handbag with a detachable strap and a magnetic closure." }),
  build({ id: "LA-AC-033", name: "Tinted Acetate Sunglasses", cat: "Accessories", g: "unisex", price: 1990, orig: 2490, img: [36557821, 17663259], sizes: "one", colors: "Black, Tan", stock: 25, n: true, tags: "sunglasses,eyewear,acetate,accessory", col: `${C},${Z}`, desc: "Bold acetate frames with softly tinted UV-protective lenses (demo spec)." }),
  build({ id: "LA-AC-034", name: "Quilted Shoulder Bag", cat: "Accessories", g: "women", price: 5490, img: [18220122, 33471459], sizes: "one", colors: "Black, Blush", stock: 9, tags: "quilted,shoulder bag,handbag,accessory", col: `${S},${M}`, desc: "A softly quilted shoulder bag with a champagne-toned chain strap." }),
  build({ id: "LA-AC-035", name: "Signature Accessory Edit", cat: "Accessories", g: "unisex", price: 2290, img: [9595291, 9595286], sizes: "one", colors: "Champagne, Black", stock: 16, tags: "gift,accessory,edit,set", col: `${Z}`, desc: "A curated accessory edit to finish every look. (Illustrative demo item.)" }),
];

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}
export function getProductById(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}
export function getBestSellers(limit = 8) {
  return PRODUCTS.filter((p) => p.bestSeller).slice(0, limit);
}
export function getRelated(product: Product, limit = 4) {
  const same = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category);
  const others = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category !== product.category && (p.gender === product.gender || p.gender === "unisex"),
  );
  return [...same, ...others].slice(0, limit);
}
