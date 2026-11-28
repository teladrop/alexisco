import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient, createServiceClient } from "@/src/lib/supabase/server";
import { products } from "@/src/data/shop/products";

export async function POST(req: NextRequest) {
  // Auth check
  const auth = await createServerSupabaseClient();
  const { data: { user } } = await auth.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });

  const sb = createServiceClient();

  // Get slugs already in DB so we don't duplicate
  const { data: existing } = await (sb.from("shop_products" as never) as ReturnType<typeof sb.from>)
    .select("slug");
  const existingSlugs = new Set(((existing ?? []) as { slug: string }[]).map((r) => r.slug));

  const toInsert = products
    .filter((p) => !existingSlugs.has(p.slug))
    .map((p) => ({
      slug:          p.slug,
      name:          p.name,
      tagline:       p.tagline,
      description:   p.description,
      category_slug: p.category,
      price:         p.price,
      compare_price: p.comparePrice ?? null,
      badge:         p.badge ?? null,
      images:        p.images,
      variants:      p.variants ?? [],
      features:      p.features,
      specs:         p.specs ?? [],
      in_stock:      p.inStock,
      rating:        p.rating,
      review_count:  p.reviewCount,
      related_slugs: p.related,
      published:     true,
    }));

  if (toInsert.length === 0) {
    return NextResponse.json({ success: true, inserted: 0, message: "All sample products already exist in the database." });
  }

  const { error } = await (sb.from("shop_products" as never) as ReturnType<typeof sb.from>)
    .insert(toInsert as never);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ success: true, inserted: toInsert.length });
}
