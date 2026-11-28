import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createServiceClient } from "@/src/lib/supabase/server";
import type { ContactEnquiryInsert } from "@/src/lib/supabase/types";
import { sendContactFormReceived } from "@/src/lib/mailer";
import { sendWhatsApp, newContactMessage } from "@/src/lib/whatsapp";

const schema = z.object({
  fullName: z.string().min(2),
  email:    z.string().email(),
  phone:    z.string().optional(),
  subject:  z.string().min(1),
  message:  z.string().min(10),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = schema.parse(body);

    const supabase = createServiceClient();
    const row: ContactEnquiryInsert = {
      full_name: data.fullName,
      email:     data.email,
      phone:     data.phone ?? null,
      subject:   data.subject,
      message:   data.message,
    };

    const { error } = await supabase
      .from("contact_enquiries")
      .insert(row as never);

    if (error) {
      console.error("[contact] Supabase error:", error.message);
      return NextResponse.json({ success: false, message: "Failed to save enquiry." }, { status: 500 });
    }

    // Send confirmation emails (non-blocking)
    sendContactFormReceived({
      fullName: data.fullName,
      email:    data.email,
      phone:    data.phone,
      subject:  data.subject,
      message:  data.message,
    }).catch((err) => console.error("[mailer] Contact form email failed:", err));

    sendWhatsApp(newContactMessage({
      name:    data.fullName,
      email:   data.email,
      subject: data.subject,
    })).catch((err) => console.error("[whatsapp] Contact notification failed:", err));

    return NextResponse.json({ success: true, message: "Enquiry received." });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: err.issues }, { status: 400 });
    }
    return NextResponse.json({ success: false, message: "Internal server error." }, { status: 500 });
  }
}
