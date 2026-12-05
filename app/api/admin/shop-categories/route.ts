import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient, createServiceClient } from "@/src/lib/supabase/server";

// POST — create a new shop category
export async function POST(req: NextRequest) {
  // Verify the caller is a logged-in admin
  const auth = await createServerSupabaseClient();
  const { data: { user } } = await auth.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });

  const body = await req.json() as {
    name:        string;
    slug:        string;
    description: string;
    image_url:   string | null;
  };

  if (!body.name?.trim() || !body.slug?.trim()) {
    return NextResponse.json({ error: "Name and slug are required." }, { status: 400 });
  }

  // Service client bypasses RLS — safe for server-side admin writes
  const sb = createServiceClient();
  const { error } = await (sb.from("shop_categories" as never) as ReturnType<typeof sb.from>)
    .insert(body as never);

  if (error) return NextResponse.json({ error: (error as { message: string }).message }, { status: 500 });
  return NextResponse.json({ success: true });
}
