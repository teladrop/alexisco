import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/src/lib/supabase/server";
import type { JobApplicationInsert } from "@/src/lib/supabase/types";
import { sendJobApplicationReceived } from "@/src/lib/mailer";
import { sendWhatsApp, newJobApplicationMessage } from "@/src/lib/whatsapp";

const ALLOWED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const MAX_BYTES = 5 * 1024 * 1024;

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    const fields = [
      "fullName","email","phone","location","position",
      "employmentType","availability","experience","whyUs",
      "education","skills","references",
    ] as const;
    const data: Record<string, string> = {};
    for (const f of fields) data[f] = formData.get(f)?.toString() ?? "";

    const cv = formData.get("cv") as File | null;
    if (!cv)
      return NextResponse.json({ success: false, message: "CV is required." }, { status: 400 });
    if (!ALLOWED_TYPES.includes(cv.type))
      return NextResponse.json({ success: false, message: "Invalid file type. Upload a PDF or Word document." }, { status: 400 });
    if (cv.size > MAX_BYTES)
      return NextResponse.json({ success: false, message: "File too large (max 5 MB)." }, { status: 400 });

    const app_ref  = `APP-${Date.now().toString().slice(-8)}`;
    const supabase = createServiceClient();

    // Upload CV to private Storage bucket "job-applications"
    const fileExt  = cv.name.split(".").pop() ?? "pdf";
    const filePath = `applications/${app_ref}/cv.${fileExt}`;
    const buffer   = Buffer.from(await cv.arrayBuffer());

    const { error: uploadError } = await supabase.storage
      .from("job-applications")
      .upload(filePath, buffer, { contentType: cv.type, upsert: false });

    if (uploadError) console.error("[careers/apply] Storage upload error:", uploadError.message);

    const cv_url = uploadError ? null : filePath;

    const row: JobApplicationInsert = {
      app_ref,
      full_name:          data.fullName,
      email:              data.email,
      phone:              data.phone,
      applicant_location: data.location,
      position:           data.position,
      employment_type:    data.employmentType,
      availability:       data.availability,
      experience:         data.experience,
      why_us:             data.whyUs,
      education:          data.education,
      skills:             data.skills,
      referee_contacts:   data.references || null,
      cv_url,
    };

    const { error: dbError } = await supabase
      .from("job_applications")
      .insert(row as never);

    if (dbError) {
      console.error("[careers/apply] DB error:", dbError.message);
      return NextResponse.json({ success: false, message: "Failed to save application." }, { status: 500 });
    }

    // Send confirmation emails (non-blocking)
    sendJobApplicationReceived({
      fullName: data.fullName,
      email:    data.email,
      position: data.position,
      appRef:   app_ref,
    }).catch((err) => console.error("[mailer] Job application email failed:", err));

    sendWhatsApp(newJobApplicationMessage({
      appRef:   app_ref,
      name:     data.fullName,
      position: data.position,
    })).catch((err) => console.error("[whatsapp] Job application notification failed:", err));

    return NextResponse.json({ success: true, reference: app_ref });
  } catch (err) {
    console.error("[careers/apply] Error:", err);
    return NextResponse.json({ success: false, message: "Internal server error." }, { status: 500 });
  }
}
