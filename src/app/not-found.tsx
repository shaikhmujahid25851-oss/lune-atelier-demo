import Link from "next/link";
import { LogoMark } from "@/components/ui/Logo";
import { btnOutline, btnPrimary } from "@/components/ui/styles";

export const metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-20 text-center">
      <LogoMark className="h-16 w-16" />
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.35em] text-champagne-dark">Error 404</p>
      <h1 className="mt-3 text-5xl sm:text-6xl">This page has slipped out of season.</h1>
      <p className="mt-4 text-muted">The page you’re looking for doesn’t exist or may have moved. Let’s get you back to the collection.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className={btnPrimary}>Back to Home</Link>
        <Link href="/shop" className={btnOutline}>Shop All</Link>
      </div>
    </section>
  );
}
