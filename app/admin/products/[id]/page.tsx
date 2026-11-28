export const instant = false;

import { createServiceClient } from "@/src/lib/supabase/server";
import type { ShopProductRow, ShopCategoryRow } from "@/src/lib/supabase/types";
import { notFound } from "next/navigation";
import { ProductForm } from "@/src/components/admin/product-form";
import { AdminPageHeader } from "@/src/components/admin/admin-ui";
import { Package } from "lucide-react";

export default async function EditProductPage({ params }: PageProps<"/admin/products/[id]">) {
  const { id } = await params;
  const sb = createServiceClient();

  const [{ data: pRaw }, { data: cRaw }] = await Promise.all([
    (sb.from("shop_products" as never) as ReturnType<typeof sb.from>).select("*").eq("id", id).single(),
    (sb.from("shop_categories" as never) as ReturnType<typeof sb.from>).select("slug, name").order("sort_order"),
  ]);

  const product = pRaw as ShopProductRow | null;
  const cats    = (cRaw ?? []) as Pick<ShopCategoryRow, "slug" | "name">[];
  if (!product) notFound();

  const initial = {
    id: product.id,
    slug: product.slug, name: product.name, tagline: product.tagline ?? "",
    description: product.description ?? "", category_slug: product.category_slug,
    price: String(product.price),
    compare_price: product.compare_price ? String(product.compare_price) : "",
    badge: product.badge ?? "",
    images: (product.images as { src: string; alt: string }[]) ?? [],
    variants: (product.variants as { label: string; options: { id: string; label: string; stock: number }[] }[]) ?? [],
    features: (product.features as string[]) ?? [],
    specs: (product.specs as { label: string; value: string }[]) ?? [],
    in_stock: product.in_stock, published: product.published,
    related_slugs: (product.related_slugs as string[]) ?? [],
  };

  return (
    <div>
      <AdminPageHeader title={`Edit: ${product.name}`} icon={Package} />
      <ProductForm initial={initial} categories={cats} />
    </div>
  );
}
