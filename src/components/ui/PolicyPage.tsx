import type { ReactNode } from "react";
import PageHeader from "./PageHeader";
import { DemoNotice } from "./Bits";
import { container } from "./styles";

export interface PolicySection { title: string; body: ReactNode }

export default function PolicyPage({ title, intro, sections }: { title: string; intro: string; sections: PolicySection[] }) {
  return (
    <>
      <PageHeader title={title} eyebrow="Policies" description={intro} crumbs={[{ label: title }]} />
      <article className={`${container} max-w-4xl py-10 sm:py-14`}>
        <DemoNotice><strong>Illustrative placeholder.</strong> This policy is sample content for the NEXORA portfolio demo. It must be reviewed and verified by the real business owner before use. No delivery times, refunds or legal commitments are being promised.</DemoNotice>
        <div className="mt-10 space-y-10">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="text-3xl">{s.title}</h2>
              <div className="mt-3 space-y-3 leading-relaxed text-muted">{s.body}</div>
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
