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
    const { transaction_id, tx_ref, orderData, items, total } = await req.json() as {
      transaction_id: number;    // Flutterwave's numeric transaction ID (used to verify)
      tx_ref:         string;    // merchant-generated reference (shown to customer)
      orderData:      CheckoutCustomer;
      items:          CartItem[];
      total:          number;
    };

    if (!transaction_id) {
      return NextResponse.json({ success: false, message: "No transaction ID provided." }, { status: 400 });
    }

    // ── 1. Verify transaction with Flutterwave ────────────────────────────────
    // GET /v3/transactions/{id}/verify — Bearer token auth
    const secretKey = process.env.FLW_SECRET_KEY;

    if (!secretKey) {
      console.error("[Flutterwave] Secret key not configured");
      return NextResponse.json({ success: false, message: "Payment credentials not configured." }, { status: 500 });
    }

    const verifyRes = await fetch(
      `https://api.flutterwave.com/v3/transactions/${transaction_id}/verify`,
      {
        method:  "GET",
        headers: {
          Authorization: `Bearer ${secretKey}`,
          "Content-Type": "application/json",
        },
      }
    );

    const verifyData = await verifyRes.json() as {
      status:  string;
      message: string;
      data?: {
        status:   string;
        tx_ref:   string;
        amount:   number;
        currency: string;
      };
    };

    if (
      !verifyRes.ok ||
      verifyData.status !== "success" ||
      verifyData.data?.status !== "successful" ||
      verifyData.data?.tx_ref !== tx_ref ||
      verifyData.data?.amount !== total         // guard against amount tampering
    ) {
      console.warn("[Flutterwave] Verification failed:", verifyData.message);
      return NextResponse.json({ success: false, message: "Payment verification failed." }, { status: 400 });
    }

    const paidAmount = verifyData.data!.amount;
    const delivery   = total > 50000 ? 0 : 2500;
    const subtotal   = total - delivery;
    const order_ref  = `ORD-${Date.now().toString().slice(-8)}`;
    const supabase   = createServiceClient();

    // ── 2. Save confirmed order ───────────────────────────────────────────────
    const row: ShopOrderInsert = {
      order_ref,
      paystack_ref:     tx_ref,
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
      total:            paidAmount,
      status:           "paid",
      paid_at:          new Date().toISOString(),
    };

    const { error } = await supabase
      .from("shop_orders")
      .insert(row as never);

    if (error) {
      console.error("[shop/verify-payment] DB insert error:", error.message);
    }

    // ── 3. Send confirmation email (non-blocking) ─────────────────────────────
    sendOrderConfirmed({
      firstName:   orderData.firstName,
      email:       orderData.email,
      orderRef:    order_ref,
      paymentRef:  tx_ref,
      items:       items.map((i) => ({
        name:     i.product.name,
        quantity: i.quantity,
        price:    i.product.price,
        variants: i.selectedVariants,
      })),
      subtotal,
      deliveryFee: delivery,
      total:       paidAmount,
      address:     orderData.address,
      city:        orderData.city,
      state:       orderData.state,
    }).catch((err) => console.error("[mailer] Order confirmed email failed:", err));

    // ── 4. WhatsApp admin notification (non-blocking) ─────────────────────────
    sendWhatsApp(newOrderMessage({
      orderRef: order_ref,
      name:     `${orderData.firstName} ${orderData.lastName}`,
      total:    paidAmount,
      items:    items.map((i) => ({
        name:     i.product.name,
        quantity: i.quantity,
        variants: i.selectedVariants,
      })),
      city:  orderData.city,
      state: orderData.state,
    })).catch((err) => console.error("[whatsapp] Order notification failed:", err));

    return NextResponse.json({ success: true, reference: order_ref, amount: paidAmount });
  } catch (err) {
    console.error("[shop/verify-payment] Unexpected error:", err);
    return NextResponse.json({ success: false, message: "Internal server error." }, { status: 500 });
  }
}
