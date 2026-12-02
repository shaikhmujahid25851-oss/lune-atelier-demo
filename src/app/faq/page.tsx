import { ChevronDown } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { FAQS } from "@/data/content";
import { container, btnWhatsApp } from "@/components/ui/styles";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { GENERAL_ENQUIRY_MESSAGE, whatsappLink } from "@/lib/constants";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("FAQ", "Frequently asked questions about ordering, WhatsApp checkout, sizing, shipping and returns at LUNE ATELIER.", "/faq");

export default function FaqPage() {
  return (
    <>
      <PageHeader title="Frequently Asked Questions" eyebrow="Help" crumbs={[{ label: "FAQ" }]} />
      <section className={`${container} max-w-3xl py-12`}>
        <div className="divide-y divide-midnight/15 border-y border-midnight/15">
          {FAQS.map((f) => (
            <details key={f.q} className="group py-2">
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 font-serif text-xl sm:text-2xl">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="pb-4 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="mb-4 text-muted">Still have a question?</p>
          <a href={whatsappLink(GENERAL_ENQUIRY_MESSAGE)} target="_blank" rel="noopener noreferrer" className={btnWhatsApp}><WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp</a>
        </div>
      </section>
    </>
  );
}
