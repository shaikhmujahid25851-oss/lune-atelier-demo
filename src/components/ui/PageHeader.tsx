import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { container } from "./styles";

export default function PageHeader({
  title,
  eyebrow,
  description,
  crumbs = [],
}: {
  title: string;
  eyebrow?: string;
  description?: string;
  crumbs?: { label: string; href?: string }[];
}) {
  return (
    <header className="border-b border-midnight/10 bg-beige/50">
      <div className={`${container} py-10 sm:py-14 lg:py-16`}>
        <nav aria-label="Breadcrumb" className="mb-5 text-[0.7rem] uppercase tracking-[0.18em] text-muted">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link href="/" className="hover:text-midnight">Home</Link></li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <ChevronRight className="h-3 w-3" aria-hidden />
                {c.href ? <Link href={c.href} className="hover:text-midnight">{c.label}</Link> : <span aria-current="page" className="text-midnight">{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-champagne-dark">{eyebrow}</p>}
        <h1 className="break-words text-4xl leading-tight sm:text-5xl lg:text-6xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
      </div>
    </header>
  );
}
