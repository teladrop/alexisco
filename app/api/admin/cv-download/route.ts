import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/src/lib/supabase/server";
import { createServerSupabaseClient } from "@/src/lib/supabase/server";

export async function GET(req: NextRequest) {
  // Verify user is authenticated
  const client = await createServerSupabaseClient();
  const { data: { user } } = await client.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });

  const path = req.nextUrl.searchParams.get("path");
  if (!path) return NextResponse.json({ error: "No path" }, { status: 400 });

  const sb = createServiceClient();
  const { data, error } = await sb.storage.from("job-applications").createSignedUrl(path, 300);
  if (error || !data) return NextResponse.json({ error: "File not found" }, { status: 404 });

  return NextResponse.redirect(data.signedUrl);
}
