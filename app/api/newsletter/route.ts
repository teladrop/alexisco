import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createServiceClient } from "@/src/lib/supabase/server";
import type { NewsletterInsert } from "@/src/lib/supabase/types";

const schema = z.object({ email: z.string().email() });

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email } = schema.parse(body);

    const supabase = createServiceClient();
    const row: NewsletterInsert = { email, status: "active" };

    const { error } = await supabase
      .from("newsletter_subscribers")
      .upsert(row as never, { onConflict: "email", ignoreDuplicates: true });

    if (error) {
      console.error("[newsletter] Supabase error:", error.message);
      return NextResponse.json({ success: false, message: "Failed to subscribe." }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: err.issues }, { status: 400 });
    }
    return NextResponse.json({ success: false, message: "Internal server error." }, { status: 500 });
  }
}
