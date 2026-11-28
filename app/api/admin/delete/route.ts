import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient, createServiceClient } from "@/src/lib/supabase/server";

// Tables that require service-role deletion (protected by RLS)
const SERVICE_ROLE_TABLES = new Set([
  "shop_products",
  "shop_categories",
  "blog_posts",
  "blog_categories",
  "shop_orders",
  "job_applications",
  "booking_requests",
  "contact_enquiries",
  "newsletter_subscribers",
]);

export async function DELETE(req: NextRequest) {
  // Must be authenticated
  const auth = await createServerSupabaseClient();
  const { data: { user } } = await auth.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });

  const { table, id } = await req.json() as { table: string; id: string };

  if (!table || !id) {
    return NextResponse.json({ error: "Missing table or id" }, { status: 400 });
  }

  if (!SERVICE_ROLE_TABLES.has(table)) {
    return NextResponse.json({ error: "Table not permitted" }, { status: 403 });
  }

  const sb = createServiceClient();
  const { error } = await (sb.from(table as never) as ReturnType<typeof sb.from>)
    .delete()
    .eq("id", id);

  if (error) {
    console.error(`[admin/delete] ${table}/${id}:`, error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
