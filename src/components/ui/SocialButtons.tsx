"use client";

import { FacebookIcon, InstagramIcon, PinterestIcon } from "./Icons";
import { useStore } from "@/components/providers/StoreProvider";

export default function SocialButtons() {
  const { toast } = useStore();
  return (
    <div className="flex gap-2">
      {[
        { n: "Instagram", i: <InstagramIcon /> },
        { n: "Facebook", i: <FacebookIcon /> },
        { n: "Pinterest", i: <PinterestIcon /> },
      ].map((s) => (
        <button key={s.n} type="button" onClick={() => toast(`${s.n} profile is a placeholder in this demo.`, "info")} aria-label={`${s.n} (placeholder)`} className="flex h-11 w-11 items-center justify-center border border-midnight/25 hover:border-midnight hover:bg-midnight hover:text-ivory">
          {s.i}
        </button>
      ))}
    </div>
  );
}
