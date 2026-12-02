import { Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import ContactForm from "@/components/forms/ContactForm";
import { WhatsAppIcon } from "@/components/ui/Icons";
import SocialButtons from "@/components/ui/SocialButtons";
import { btnOutline, btnWhatsApp, container } from "@/components/ui/styles";
import { GENERAL_ENQUIRY_MESSAGE, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/constants";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Contact", "Contact LUNE ATELIER via WhatsApp or phone (+91 82874 42290). Demo contact form, business hours and address placeholders.", "/contact");

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact Us" eyebrow="We’d Love to Hear From You" description="Chat on WhatsApp, call the store, or send a message." crumbs={[{ label: "Contact" }]} />
      <section className={`${container} grid gap-12 py-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20`}>
        <div className="min-w-0 space-y-8">
          <div className="bg-white p-6 sm:p-8">
            <h2 className="text-3xl">Talk to the Store</h2>
            <p className="mt-2 text-muted">The fastest way to reach LUNE ATELIER.</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappLink(GENERAL_ENQUIRY_MESSAGE)} target="_blank" rel="noopener noreferrer" className={btnWhatsApp}><WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp</a>
              <a href={PHONE_TEL} className={btnOutline}><Phone className="h-4 w-4" aria-hidden /> {PHONE_DISPLAY}</a>
            </div>
          </div>
          <ul className="space-y-5 text-muted">
            <li className="flex gap-3"><Phone className="mt-1 h-5 w-5 shrink-0 text-champagne-dark" aria-hidden /><span><strong className="block text-midnight">Phone</strong><a href={PHONE_TEL} className="underline underline-offset-4">{PHONE_DISPLAY}</a></span></li>
            <li className="flex gap-3"><Mail className="mt-1 h-5 w-5 shrink-0 text-champagne-dark" aria-hidden /><span><strong className="block text-midnight">Email</strong>Placeholder — email address to be added by the business owner.</span></li>
            <li className="flex gap-3"><MapPin className="mt-1 h-5 w-5 shrink-0 text-champagne-dark" aria-hidden /><span><strong className="block text-midnight">Address</strong>Placeholder — studio address to be added.</span></li>
            <li className="flex gap-3"><Clock className="mt-1 h-5 w-5 shrink-0 text-champagne-dark" aria-hidden /><span><strong className="block text-midnight">Business Hours</strong>Placeholder — hours to be confirmed by the store.</span></li>
          </ul>
          <div><p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]">Follow (placeholders)</p><SocialButtons /></div>
        </div>
        <div className="min-w-0"><h2 className="mb-6 text-3xl">Send a Message</h2><ContactForm /></div>
      </section>
    </>
  );
}
