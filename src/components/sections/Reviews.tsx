import { Star } from "lucide-react";
import { REVIEWS } from "@/data/content";
import { DemoNotice, SectionHeading } from "@/components/ui/Bits";
import { container } from "@/components/ui/styles";

export default function Reviews() {
  return (
    <section className="bg-beige/60 py-16 sm:py-24" aria-labelledby="reviews-title">
      <div className={container}>
        <SectionHeading eyebrow="Kind Words" title="Loved by Style Seekers" />
        <h2 id="reviews-title" className="sr-only">Customer reviews</h2>
        <div className="mx-auto mb-10 max-w-2xl">
          <DemoNotice><strong>Demo testimonials.</strong> These reviews are fictional placeholders written for this portfolio demo and are not genuine customer feedback.</DemoNotice>
        </div>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r) => (
            <li key={r.name} className="flex flex-col bg-white p-6 sm:p-8">
              <div className="flex gap-0.5" role="img" aria-label={`${r.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < r.rating ? "fill-champagne text-champagne" : "text-midnight/20"}`} />
                ))}
              </div>
              <h3 className="mt-4 text-2xl">{r.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">“{r.text}”</p>
              <p className="mt-5 text-xs uppercase tracking-[0.15em]">{r.name} · {r.city} <span className="text-champagne-dark">· Fictional demo</span></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
