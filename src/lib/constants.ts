export const BRAND = {
  name: "LUNE ATELIER",
  tagline: "Wear Your Own Story.",
  support: "Discover thoughtfully curated fashion designed to make every moment feel special.",
};

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://lune-atelier.example.com";

/** Owner WhatsApp number in international format (no +, no spaces). */
export const WHATSAPP_NUMBER = "918287442290";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const PHONE_TEL = "tel:+918287442290";
export const PHONE_DISPLAY = "+91 82874 42290";

export function whatsappLink(message?: string) {
  return message ? `${WHATSAPP_URL}?text=${encodeURIComponent(message)}` : WHATSAPP_URL;
}

export const GENERAL_ENQUIRY_MESSAGE =
  "Hello LUNE ATELIER, I would like to know more about your collection.";

export function productEnquiryMessage(name: string, id: string) {
  return `Hello LUNE ATELIER, I have a question about "${name}" (Product ID: ${id}).`;
}

/** Sample / placeholder shipping rules — to be replaced once real shipping is configured. */
export const SHIPPING_RULES = {
  freeAbove: 2999,
  flatRate: 149,
};

export const MAX_QTY_PER_ITEM = 10;

export const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat",
  "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh",
  "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
  "West Bengal", "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "New Arrivals", href: "/new-arrivals" },
  {
    label: "Women",
    href: "/women",
    children: [
      { label: "All Women", href: "/women" },
      { label: "Dresses", href: "/categories/dresses" },
      { label: "Tops", href: "/categories/tops" },
      { label: "Jeans", href: "/categories/jeans" },
      { label: "Co-ord Sets", href: "/categories/co-ord-sets" },
    ],
  },
  {
    label: "Men",
    href: "/men",
    children: [
      { label: "All Men", href: "/men" },
      { label: "Shirts", href: "/categories/shirts" },
      { label: "T-Shirts", href: "/categories/t-shirts" },
      { label: "Trousers", href: "/categories/trousers" },
      { label: "Jackets", href: "/categories/jackets" },
    ],
  },
  {
    label: "Collections",
    href: "/collections",
    children: [
      { label: "All Collections", href: "/collections" },
      { label: "Everyday Essentials", href: "/collections/everyday-essentials" },
      { label: "Modern Classics", href: "/collections/modern-classics" },
      { label: "Statement Pieces", href: "/collections/statement-pieces" },
      { label: "Casual Collection", href: "/collections/casual-collection" },
      { label: "Seasonal Edit", href: "/collections/seasonal-edit" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
