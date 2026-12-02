import { notFound } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader";
import ProductGrid from "@/components/products/ProductGrid";
import { COLLECTIONS, getCollection, productsInCollection } from "@/data/content";
import { container } from "@/components/ui/styles";
import { pageMeta } from "@/lib/meta";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) return {};
  return pageMeta(c.title, `${c.blurb} Shop the ${c.title} collection at LUNE ATELIER.`, `/collections/${slug}`, c.image);
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) notFound();
  const products = productsInCollection(c);
  return (
    <>
      <PageHeader title={c.title} eyebrow="Collection" description={c.blurb} crumbs={[{ label: "Collections", href: "/collections" }, { label: c.title }]} />
      <section className={`${container} py-12`}>
        <p className="mb-8 text-sm text-muted">{products.length} pieces</p>
        <ProductGrid products={products} />
      </section>
    </>
  );
}
