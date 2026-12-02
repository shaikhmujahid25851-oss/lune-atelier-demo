import PageHeader from "@/components/ui/PageHeader";
import { DemoNotice } from "@/components/ui/Bits";
import { container } from "@/components/ui/styles";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Size Guide", "LUNE ATELIER size guide with approximate measurements for women, men and jeans, plus how to measure.", "/size-guide");

const tables = [
  { title: "Women — Tops, Dresses & Co-ords", head: ["Size", "Bust (in)", "Waist (in)", "Hip (in)"], rows: [["XS", "32", "25", "34"], ["S", "34", "27", "36"], ["M", "36", "29", "38"], ["L", "38", "31", "40"], ["XL", "40", "33", "42"]] },
  { title: "Men — Shirts, Tees & Jackets", head: ["Size", "Chest (in)", "Waist (in)", "Shoulder (in)"], rows: [["S", "36", "30", "16.5"], ["M", "38–40", "32", "17.5"], ["L", "42", "34", "18.5"], ["XL", "44", "36", "19.5"], ["XXL", "46", "38", "20.5"]] },
  { title: "Jeans & Trousers (Waist)", head: ["Size", "Waist (in)", "Hip (in)", "Inseam (in)"], rows: [["26", "26", "35", "30"], ["28", "28", "37", "30"], ["30", "30", "39", "31"], ["32", "32", "41", "31"], ["34", "34", "43", "32"], ["36", "36", "45", "32"]] },
];

export default function SizeGuidePage() {
  return (
    <>
      <PageHeader title="Size Guide" eyebrow="Find Your Fit" description="Approximate body measurements to help you choose your size." crumbs={[{ label: "Size Guide" }]} />
      <section className={`${container} max-w-4xl py-12`}>
        <DemoNotice>Sizes are illustrative demo values. If you’re between sizes, ask the store on WhatsApp before ordering.</DemoNotice>
        <div className="mt-10 space-y-12">
          {tables.map((t) => (
            <div key={t.title}>
              <h2 className="mb-4 text-3xl">{t.title}</h2>
              <div className="overflow-x-auto border border-midnight/15 bg-white">
                <table className="w-full min-w-[420px] text-left text-sm">
                  <caption className="sr-only">{t.title}</caption>
                  <thead className="bg-midnight text-ivory"><tr>{t.head.map((h) => <th key={h} scope="col" className="px-4 py-3 text-xs uppercase tracking-[0.14em]">{h}</th>)}</tr></thead>
                  <tbody className="divide-y divide-midnight/10">
                    {t.rows.map((r) => (<tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row" className="px-4 py-3 font-semibold">{c}</th> : <td key={i} className="px-4 py-3">{c}</td>))}</tr>))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-14 bg-beige/60 p-6 sm:p-10">
          <h2 className="text-3xl">How to Measure</h2>
          <ul className="mt-4 space-y-3 leading-relaxed text-muted">
            <li><strong className="text-midnight">Bust / Chest:</strong> measure around the fullest part, keeping the tape level.</li>
            <li><strong className="text-midnight">Waist:</strong> measure around your natural waistline, the narrowest part of your torso.</li>
            <li><strong className="text-midnight">Hip:</strong> measure around the fullest part of your hips.</li>
            <li><strong className="text-midnight">Inseam:</strong> measure from the crotch to the ankle along the inside of the leg.</li>
          </ul>
        </div>
      </section>
    </>
  );
}
