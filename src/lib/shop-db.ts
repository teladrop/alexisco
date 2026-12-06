/**
 * Fetches shop data from Supabase at request time.
 * Calling connection() opts the page into dynamic rendering
 * (compatible with cacheComponents in next.config).
 */
import { connection } from "next/server";
import { createServiceClient } from "./supabase/server";
import type { ShopProductRow, ShopCategoryRow } from "./supabase/types";
import type { Product, Category } from "@/src/data/shop/types";

function rowToProduct(row: ShopProductRow): Product {
  return {
    slug:         row.slug,
    name:         row.name,
    tagline:      row.tagline ?? "",
    description:  row.description ?? "",
    category:     row.category_slug,
    price:        Number(row.price),
    comparePrice: row.compare_price ? Number(row.compare_price) : undefined,
    badge:        (row.badge as Product["badge"]) ?? undefined,
    images:       (row.images as unknown as Product["images"]) ?? [],
    variants:     (row.variants as unknown as Product["variants"]) ?? [],
    features:     (row.features as unknown as string[]) ?? [],
    specs:        (row.specs as unknown as Product["specs"]) ?? [],
    inStock:      row.in_stock,
    rating:       Number(row.rating ?? 5),
    reviewCount:  row.review_count ?? 0,
    related:      (row.related_slugs as unknown as string[]) ?? [],
  };
}

function rowToCategory(row: ShopCategoryRow): Category {
  return {
    slug:        row.slug,
    name:        row.name,
    description: row.description ?? "",
    image:       row.image_url ?? "",
  };
}

async function getClient() {
  await connection(); // tells Next.js 16 this is a runtime-only fetch
  return createServiceClient();
}

export async function getDbProducts(): Promise<Product[]> {
  try {
    const sb = await getClient();
    const { data, error } = await (sb.from("shop_products" as never) as ReturnType<typeof sb.from>)
      .select("*").eq("published", true).order("created_at", { ascending: false });
    if (error || !data) return [];
    return (data as ShopProductRow[]).map(rowToProduct);
  } catch { return []; }
}

export async function getDbProductsByCategory(categorySlug: string): Promise<Product[]> {
  try {
    const sb = await getClient();
    const { data, error } = await (sb.from("shop_products" as never) as ReturnType<typeof sb.from>)
      .select("*").eq("published", true).eq("category_slug", categorySlug)
      .order("created_at", { ascending: false });
    if (error || !data) return [];
    return (data as ShopProductRow[]).map(rowToProduct);
  } catch { return []; }
}

export async function getDbProductBySlug(slug: string): Promise<Product | null> {
  try {
    const sb = await getClient();
    const { data, error } = await (sb.from("shop_products" as never) as ReturnType<typeof sb.from>)
      .select("*").eq("slug", slug).eq("published", true).single();
    if (error || !data) return null;
    return rowToProduct(data as ShopProductRow);
  } catch { return null; }
}

export async function getDbFeaturedProducts(): Promise<Product[]> {
  try {
    const sb = await getClient();
    const { data, error } = await (sb.from("shop_products" as never) as ReturnType<typeof sb.from>)
      .select("*").eq("published", true).ilike("badge", "%Bestseller%")
      .order("created_at", { ascending: false }).limit(4);
    if (error || !data) return [];
    return (data as ShopProductRow[]).map(rowToProduct);
  } catch { return []; }
}

export async function getDbNewProducts(): Promise<Product[]> {
  try {
    const sb = await getClient();
    const { data, error } = await (sb.from("shop_products" as never) as ReturnType<typeof sb.from>)
      .select("*").eq("published", true).eq("badge", "New")
      .order("created_at", { ascending: false }).limit(4);
    if (error || !data) return [];
    return (data as ShopProductRow[]).map(rowToProduct);
  } catch { return []; }
}

export async function getDbCategories(): Promise<Category[]> {
  try {
    const sb = await getClient();
    const { data, error } = await (sb.from("shop_categories" as never) as ReturnType<typeof sb.from>)
      .select("*").order("sort_order");
    if (error || !data) return [];
    return (data as ShopCategoryRow[]).map(rowToCategory);
  } catch { return []; }
}
