import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/src/lib/supabase/server";
import type { Json, ShopOrderInsert } from "@/src/lib/supabase/types";
import type { CartItem } from "@/src/data/shop/types";
import { sendOrderConfirmed } from "@/src/lib/mailer";
import { sendWhatsApp, newOrderMessage } from "@/src/lib/whatsapp";

interface CheckoutCustomer {
  firstName: string;
  lastName:  string;
  email:     string;
  phone:     string;
  address:   string;
  city:      string;
  state:     string;
}

export async function POST(req: NextRequest) {
  try {
    const { reference, orderData, items, total } = await req.json() as {
      reference:  string;
      orderData:  CheckoutCustomer;
      items:      CartItem[];
      total:      number;
    };

    if (!reference) {
      return NextResponse.json({ success: false, message: "No reference provided." }, { status: 400 });
    }

    // ── 1. Verify with Paystack ──────────────────────────────────────────────
    const secret = process.env.PAYSTACK_SECRET_KEY;
    if (!secret) {
      console.error("[Paystack] PAYSTACK_SECRET_KEY not set");
      return NextResponse.json({ success: false, message: "Payment secret not configured." }, { status: 500 });
    }

    const psRes = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      { headers: { Authorization: `Bearer ${secret}` } }
    );
    const psData = await psRes.json() as {
      data?: { status: string; amount: number };
      message?: string;
    };

    if (!psRes.ok || psData.data?.status !== "success") {
      console.warn("[Paystack] Verification failed:", psData.message);
      return NextResponse.json({ success: false, message: "Payment verification failed." }, { status: 400 });
    }

    const paidNaira = psData.data.amount / 100;
    const delivery  = total > 50000 ? 0 : 2500;
    const subtotal  = total - delivery;
    const order_ref = `ORD-${Date.now().toString().slice(-8)}`;
    const supabase  = createServiceClient();

    // ── 2. Save confirmed order ──────────────────────────────────────────────
    const row: ShopOrderInsert = {
      order_ref,
      paystack_ref:     reference,
      first_name:       orderData.firstName,
      last_name:        orderData.lastName,
      email:            orderData.email,
      phone:            orderData.phone,
      delivery_address: orderData.address,
      city:             orderData.city,
      state:            orderData.state,
      items:            items as unknown as Json,
      subtotal,
      delivery_fee:     delivery,
      total:            paidNaira,
      status:           "paid",
      paid_at:          new Date().toISOString(),
    };

    const { error } = await supabase
      .from("shop_orders")
      .insert(row as never);

    if (error) {
      // Payment is confirmed — log but do not block client success response
      console.error("[shop/verify-payment] DB insert error:", error.message);
    }

    // Send order confirmation email (non-blocking)
    sendOrderConfirmed({
      firstName:   orderData.firstName,
      email:       orderData.email,
      orderRef:    order_ref,
      paystackRef: reference,
      items:       items.map((i) => ({
        name:     i.product.name,
        quantity: i.quantity,
        price:    i.product.price,
        variants: i.selectedVariants,
      })),
      subtotal:    subtotal,
      deliveryFee: delivery,
      total:       paidNaira,
      address:     orderData.address,
      city:        orderData.city,
      state:       orderData.state,
    }).catch((err) => console.error("[mailer] Order confirmed email failed:", err));

    // WhatsApp admin notification (non-blocking)
    sendWhatsApp(newOrderMessage({
      orderRef: order_ref,
      name:     `${orderData.firstName} ${orderData.lastName}`,
      total:    paidNaira,
      items:    items.map((i) => ({
        name:     i.product.name,
        quantity: i.quantity,
        variants: i.selectedVariants,
      })),
      city:  orderData.city,
      state: orderData.state,
    })).catch((err) => console.error("[whatsapp] Order notification failed:", err));

    return NextResponse.json({ success: true, reference: order_ref, amount: paidNaira });
  } catch (err) {
    console.error("[shop/verify-payment] Unexpected error:", err);
    return NextResponse.json({ success: false, message: "Internal server error." }, { status: 500 });
  }
}
