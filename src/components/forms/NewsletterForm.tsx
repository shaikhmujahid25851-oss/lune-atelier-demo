"use client";

import { useState } from "react";
import { btnGold, inputClass } from "@/components/ui/styles";

export default function NewsletterForm({ dark = true }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setState("error");
      return;
    }
    setState("done");
    setEmail("");
  }

  return (
    <form onSubmit={submit} noValidate className="mx-auto w-full max-w-lg">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">Email address</label>
        <input
          id="newsletter-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setState("idle"); }}
          placeholder="Your email address"
          aria-invalid={state === "error"}
          aria-describedby="newsletter-msg"
          className={inputClass}
        />
        <button type="submit" className={`${btnGold} shrink-0`}>Subscribe (Demo)</button>
      </div>
      <p id="newsletter-msg" role="status" className={`mt-3 text-sm ${state === "error" ? "text-red-300" : dark ? "text-ivory/70" : "text-muted"}`}>
        {state === "error" && "Please enter a valid email address."}
        {state === "done" && "This is a demo form — your email was not saved or sent anywhere. No subscription has been created."}
        {state === "idle" && "Demo only: no email service is connected, so subscriptions are not saved or sent."}
      </p>
    </form>
  );
}
