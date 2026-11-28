import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createServiceClient } from "@/src/lib/supabase/server";
import type { BookingRequestInsert } from "@/src/lib/supabase/types";
import { sendWhatsApp, newBookingMessage } from "@/src/lib/whatsapp";

const schema = z.object({
  fullName:      z.string().min(2),
  email:         z.string().email(),
  phone:         z.string().min(7),
  service:       z.string().min(1),
  propertyType:  z.string().min(1),
  propertySize:  z.string().min(1),
  preferredDate: z.string().min(1),
  preferredTime: z.string().min(1),
  location:      z.string().min(5),
  instructions:  z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = schema.parse(body);
    const booking_ref = `REQ-${Date.now().toString().slice(-6)}`;

    const supabase = createServiceClient();
    const row: BookingRequestInsert = {
      booking_ref,
      full_name:      data.fullName,
      email:          data.email,
      phone:          data.phone,
      service:        data.service,
      property_type:  data.propertyType,
      property_size:  data.propertySize,
      preferred_date: data.preferredDate,
      preferred_time: data.preferredTime,
      location:       data.location,
      instructions:   data.instructions ?? null,
    };

    const { error } = await supabase
      .from("booking_requests")
      .insert(row as never);

    if (error) {
      console.error("[booking] Supabase error:", error.message);
      return NextResponse.json({ success: false, message: "Failed to save booking request." }, { status: 500 });
    }

    sendWhatsApp(newBookingMessage({
      bookingRef: booking_ref,
      name:       data.fullName,
      service:    data.service,
      date:       data.preferredDate,
      time:       data.preferredTime,
      location:   data.location,
    })).catch((err) => console.error("[whatsapp] Booking notification failed:", err));

    return NextResponse.json({ success: true, reference: booking_ref });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: err.issues }, { status: 400 });
    }
    return NextResponse.json({ success: false, message: "Internal server error." }, { status: 500 });
  }
}
