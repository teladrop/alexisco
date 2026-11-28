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
    const { transactionReference, paymentReference, orderData, items, total } = await req.json() as {
      transactionReference: string;   // Monnify's internal ref (used to verify)
      paymentReference:     string;   // merchant-generated ref (shown to customer)
      orderData:            CheckoutCustomer;
      items:                CartItem[];
      total:                number;
    };

    if (!transactionReference) {
      return NextResponse.json({ success: false, message: "No transaction reference provided." }, { status: 400 });
    }

    // ── 1. Authenticate with Monnify (Basic auth = base64(apiKey:secretKey)) ──
    const apiKey    = process.env.NEXT_PUBLIC_MONNIFY_API_KEY;
    const secretKey = process.env.MONNIFY_SECRET_KEY;
    const baseUrl   = process.env.MONNIFY_BASE_URL ?? "https://sandbox.monnify.com";

    if (!apiKey || !secretKey) {
      console.error("[Monnify] API key or secret not configured");
      return NextResponse.json({ success: false, message: "Payment credentials not configured." }, { status: 500 });
    }

    const credentials = Buffer.from(`${apiKey}:${secretKey}`).toString("base64");

    // ── 2. Verify transaction status ──────────────────────────────────────────
    // GET /api/v2/transactions/{urlEncodedTransactionRef}
    const verifyRes = await fetch(
      `${baseUrl}/api/v2/transactions/${encodeURIComponent(transactionReference)}`,
      {
        method:  "GET",
        headers: { Authorization: `Basic ${credentials}` },
      }
    );

    const verifyData = await verifyRes.json() as {
      requestSuccessful: boolean;
      responseMessage:   string;
      responseBody?: {
        paymentStatus: string;
        amountPaid:    number;
        totalPayable:  number;
      };
    };

    if (!verifyRes.ok || !verifyData.requestSuccessful || verifyData.responseBody?.paymentStatus !== "PAID") {
      console.warn("[Monnify] Verification failed:", verifyData.responseMessage);
      return NextResponse.json({ success: false, message: "Payment verification failed." }, { status: 400 });
    }

    const paidNaira = verifyData.responseBody!.amountPaid;
    const delivery  = total > 50000 ? 0 : 2500;
    const subtotal  = total - delivery;
    const order_ref = `ORD-${Date.now().toString().slice(-8)}`;
    const supabase  = createServiceClient();

    // ── 3. Save confirmed order ───────────────────────────────────────────────
    const row: ShopOrderInsert = {
      order_ref,
      paystack_ref:     paymentReference,   // reusing existing column for Monnify ref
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
      console.error("[shop/verify-payment] DB insert error:", error.message);
    }

    // ── 4. Send confirmation email (non-blocking) ─────────────────────────────
    sendOrderConfirmed({
      firstName:   orderData.firstName,
      email:       orderData.email,
      orderRef:    order_ref,
      paymentRef:  paymentReference,
      items:       items.map((i) => ({
        name:     i.product.name,
        quantity: i.quantity,
        price:    i.product.price,
        variants: i.selectedVariants,
      })),
      subtotal,
      deliveryFee: delivery,
      total:       paidNaira,
      address:     orderData.address,
      city:        orderData.city,
      state:       orderData.state,
    }).catch((err) => console.error("[mailer] Order confirmed email failed:", err));

    // ── 5. WhatsApp admin notification (non-blocking) ─────────────────────────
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
