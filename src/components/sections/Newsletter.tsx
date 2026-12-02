import NewsletterForm from "@/components/forms/NewsletterForm";
import { container } from "@/components/ui/styles";

export default function Newsletter() {
  return (
    <section className="bg-charcoal py-16 text-ivory sm:py-20" aria-labelledby="newsletter-title">
      <div className={`${container} text-center`}>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-champagne">Stay Inspired</p>
        <h2 id="newsletter-title" className="mx-auto max-w-xl text-3xl sm:text-5xl">Join the LUNE Letter</h2>
        <p className="mx-auto mb-8 mt-4 max-w-md text-ivory/70">Preview of a newsletter signup. New arrivals and styling notes would appear here once an email service is connected.</p>
        <NewsletterForm />
      </div>
    </section>
  );
}
