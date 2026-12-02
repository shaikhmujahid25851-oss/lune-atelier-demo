import { notFound } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader";
import ShopSection from "@/components/products/ShopSection";
import { CATEGORY_LIST, getCategoryBySlug } from "@/data/content";
import { pageMeta } from "@/lib/meta";

export function generateStaticParams() {
  return CATEGORY_LIST.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return {};
  return pageMeta(cat.name, `Shop ${cat.name} at LUNE ATELIER — demo catalogue.`, `/categories/${slug}`, cat.image);
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) notFound();
  return (
    <>
      <PageHeader title={cat.name} eyebrow="Category" crumbs={[{ label: "Categories", href: "/categories" }, { label: cat.name }]} />
      <ShopSection fixed={{ category: slug }} />
    </>
  );
}
