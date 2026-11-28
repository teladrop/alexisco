import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient, createServiceClient } from "@/src/lib/supabase/server";
import { sendOrderStatusUpdate } from "@/src/lib/mailer";
import { sendWhatsApp, orderStatusMessage } from "@/src/lib/whatsapp";

const ALLOWED_TABLES = new Set([
  "contact_enquiries",
  "booking_requests",
  "job_applications",
  "shop_orders",
  "shop_products",
  "blog_posts",
]);

// Statuses that trigger a customer email for shop orders
const NOTIFY_STATUSES = new Set(["processing", "shipped", "delivered", "cancelled", "refunded"]);

export async function PATCH(req: NextRequest) {
  const auth = await createServerSupabaseClient();
  const { data: { user } } = await auth.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });

  const { table, id, status } = await req.json() as { table: string; id: string; status: string };

  if (!table || !id || !status) {
    return NextResponse.json({ error: "Missing table, id or status" }, { status: 400 });
  }
  if (!ALLOWED_TABLES.has(table)) {
    return NextResponse.json({ error: "Table not permitted" }, { status: 403 });
  }

  const sb = createServiceClient();
  const { error } = await (sb.from(table as never) as ReturnType<typeof sb.from>)
    .update({ status } as never)
    .eq("id", id);

  if (error) {
    console.error(`[admin/update-status] ${table}/${id}:`, error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Send status email for shop orders if the status warrants it
  if (table === "shop_orders" && NOTIFY_STATUSES.has(status)) {
    // Fetch order details needed for the email
    const { data: order } = await (sb.from("shop_orders" as never) as ReturnType<typeof sb.from>)
      .select("first_name, email, order_ref")
      .eq("id", id)
      .single();

    if (order) {
      const o = order as { first_name: string; email: string; order_ref: string };
      sendOrderStatusUpdate({
        firstName: o.first_name,
        email:     o.email,
        orderRef:  o.order_ref,
        status,
      }).catch((err) => console.error("[mailer] Order status email failed:", err));

      sendWhatsApp(orderStatusMessage({
        orderRef: o.order_ref,
        name:     o.first_name,
        status,
      })).catch((err) => console.error("[whatsapp] Order status notification failed:", err));
    }
  }

  return NextResponse.json({ success: true });
}
