import { Suspense } from "react";
import ShopBrowser, { type FixedScope } from "./ShopBrowser";
import { container } from "@/components/ui/styles";

function ShopSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3" aria-busy="true" aria-label="Loading products">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i}>
          <div className="skeleton aspect-[4/5]" />
          <div className="skeleton mt-3 h-4 w-3/4" />
          <div className="skeleton mt-2 h-4 w-1/3" />
        </div>
      ))}
    </div>
  );
}

export default function ShopSection({ fixed }: { fixed?: FixedScope }) {
  return (
    <section className={`${container} py-10 sm:py-14`}>
      <Suspense fallback={<ShopSkeleton />}>
        <ShopBrowser fixed={fixed} />
      </Suspense>
    </section>
  );
}
