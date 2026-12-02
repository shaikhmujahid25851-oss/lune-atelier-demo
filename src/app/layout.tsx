import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import StoreProvider from "@/components/providers/StoreProvider";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/layout/FloatingActions";
import { SITE_URL } from "@/lib/constants";
import { pexels } from "@/lib/utils";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-cormorant", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "LUNE ATELIER — Wear Your Own Story | Premium Fashion (Demo)",
    template: "%s | LUNE ATELIER",
  },
  description:
    "LUNE ATELIER is a premium contemporary fashion boutique demo by NEXORA. Discover thoughtfully curated clothing, everyday essentials and statement pieces.",
  openGraph: {
    type: "website",
    siteName: "LUNE ATELIER",
    title: "LUNE ATELIER — Wear Your Own Story.",
    description: "Discover thoughtfully curated fashion designed to make every moment feel special.",
    images: [{ url: `${pexels(38898771)}?auto=compress&cs=tinysrgb&w=1200`, width: 1200, height: 1800, alt: "LUNE ATELIER editorial campaign" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#171717",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <StoreProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:bg-midnight focus:px-4 focus:py-3 focus:text-ivory">
            Skip to content
          </a>
          <AnnouncementBar />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <FloatingActions />
        </StoreProvider>
      </body>
    </html>
  );
}
