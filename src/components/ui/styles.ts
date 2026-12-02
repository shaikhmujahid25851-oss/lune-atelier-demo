const base =
  "inline-flex min-h-12 items-center justify-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50 text-center";

export const btnPrimary = `${base} bg-midnight text-ivory border border-midnight hover:bg-charcoal hover:border-charcoal`;
export const btnOutline = `${base} border border-midnight text-midnight hover:bg-midnight hover:text-ivory`;
export const btnGold = `${base} bg-champagne text-midnight border border-champagne hover:bg-champagne-dark hover:border-champagne-dark`;
export const btnLight = `${base} border border-ivory/70 text-ivory hover:bg-ivory hover:text-midnight`;
export const btnWhatsApp = `${base} bg-[#1f7a4d] text-white border border-[#1f7a4d] hover:bg-[#186540]`;

export const inputClass =
  "w-full min-h-12 border border-midnight/25 bg-white px-4 py-3 text-base text-midnight placeholder:text-muted/70 transition-colors focus:border-midnight focus:outline-none focus:ring-1 focus:ring-midnight sm:text-sm";

export const container = "mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10";
