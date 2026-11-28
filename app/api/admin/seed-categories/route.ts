import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient, createServiceClient } from "@/src/lib/supabase/server";
import { categories } from "@/src/data/shop/categories";

export async function POST(req: NextRequest) {
  const auth = await createServerSupabaseClient();
  const { data: { user } } = await auth.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });

  const sb = createServiceClient();

  const { data: existing } = await (sb.from("shop_categories" as never) as ReturnType<typeof sb.from>).select("slug");
  const existingSlugs = new Set(((existing ?? []) as { slug: string }[]).map((r) => r.slug));

  const toInsert = categories
    .filter((c) => !existingSlugs.has(c.slug))
    .map((c, i) => ({
      slug:        c.slug,
      name:        c.name,
      description: c.description,
      image_url:   c.image,
      sort_order:  i + 1,
    }));

  if (toInsert.length === 0) {
    return NextResponse.json({ success: true, inserted: 0, message: "All categories already exist." });
  }

  const { error } = await (sb.from("shop_categories" as never) as ReturnType<typeof sb.from>)
    .insert(toInsert as never);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true, inserted: toInsert.length });
}
