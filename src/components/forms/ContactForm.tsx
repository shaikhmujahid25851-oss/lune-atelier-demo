"use client";

import { useState } from "react";
import { DemoNotice } from "@/components/ui/Bits";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { btnPrimary, btnWhatsApp, inputClass } from "@/components/ui/styles";
import { whatsappLink } from "@/lib/constants";

export default function ContactForm() {
  const [v, setV] = useState({ name: "", email: "", message: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  function validate() {
    const e: Record<string, string> = {};
    if (v.name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Enter a valid email address.";
    if (v.message.trim().length < 10) e.message = "Please write a message of at least 10 characters.";
    setErr(e);
    return Object.keys(e).length === 0;
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setDone(false);
    if (validate()) {
      setDone(true);
      setV({ name: "", email: "", message: "" });
    }
  }

  function viaWhatsApp() {
    if (!validate()) return;
    const text = `Hello LUNE ATELIER,\nMy name is ${v.name.trim()} (${v.email.trim()}).\n\n${v.message.trim()}`;
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  const f = (k: "name" | "email" | "message") => ({
    id: `contact-${k}`,
    value: v[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setV({ ...v, [k]: e.target.value }); setDone(false); },
    "aria-invalid": err[k] ? true : undefined,
    "aria-describedby": err[k] ? `contact-${k}-err` : undefined,
    className: inputClass,
  });
  const label = "mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em]";
  const E = ({ k }: { k: string }) => (err[k] ? <p id={`contact-${k}-err`} role="alert" className="mt-1.5 text-sm text-red-700">{err[k]}</p> : null);

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <DemoNotice><strong>Demo form.</strong> No backend is configured, so this form does not send or store messages. Use “Send via WhatsApp” to reach the store for real.</DemoNotice>
      <div><label htmlFor="contact-name" className={label}>Name</label><input {...f("name")} autoComplete="name" /><E k="name" /></div>
      <div><label htmlFor="contact-email" className={label}>Email</label><input {...f("email")} type="email" autoComplete="email" inputMode="email" /><E k="email" /></div>
      <div><label htmlFor="contact-message" className={label}>Message</label><textarea {...f("message")} rows={5} /><E k="message" /></div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" className={btnPrimary}>Send Message (Demo)</button>
        <button type="button" onClick={viaWhatsApp} className={btnWhatsApp}><WhatsAppIcon className="h-4 w-4" /> Send via WhatsApp</button>
      </div>
      {done && <p role="status" className="text-sm text-charcoal">Thanks! This is a demo form — your message was not sent or saved. To contact the store, use WhatsApp or call.</p>}
    </form>
  );
}
