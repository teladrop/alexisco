import { NextRequest, NextResponse } from "next/server";
import { createHash } from "crypto";

/**
 * POST /api/shop/flw-hash
 *
 * Generates the Flutterwave payload_hash server-side so the encryption key
 * never reaches the browser. The hash is a SHA256 of:
 *   SHA256(encryptionKey) + amount + currency + customerEmail + tx_ref
 * in that exact order, with no separators — per the Flutterwave checksum docs.
 */
export async function POST(req: NextRequest) {
  try {
    const { amount, currency, customer_email, tx_ref } = await req.json() as {
      amount:         number;
      currency:       string;
      customer_email: string;
      tx_ref:         string;
    };

    if (!amount || !currency || !customer_email || !tx_ref) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

    const encryptionKey = process.env.FLW_ENCRYPTION_KEY;
    if (!encryptionKey) {
      console.error("[flw-hash] FLW_ENCRYPTION_KEY not configured");
      return NextResponse.json({ error: "Server misconfiguration." }, { status: 500 });
    }

    // Step 1: SHA256 of the encryption key
    const hashedKey = createHash("sha256").update(encryptionKey).digest("hex");

    // Step 2: Concatenate hashed key + transaction data (no separators)
    const payload = `${hashedKey}${amount}${currency}${customer_email}${tx_ref}`;

    // Step 3: SHA256 of the concatenated string
    const payload_hash = createHash("sha256").update(payload).digest("hex");

    return NextResponse.json({ payload_hash });
  } catch (err) {
    console.error("[flw-hash] Unexpected error:", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
