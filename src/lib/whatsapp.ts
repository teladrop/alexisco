/**
 * WhatsApp notifications via CallMeBot (free, personal use).
 *
 * Setup (one-time, takes ~2 min):
 * 1. Add +34 644 59 71 67 to your WhatsApp contacts (name it "CallMeBot")
 * 2. Send this exact message to that contact via WhatsApp:
 *    I allow callmebot to send me messages
 * 3. You will receive a reply with your API key — paste it into .env.local as
 *    CALLMEBOT_API_KEY=xxxxxx
 * 4. Set ADMIN_WHATSAPP_PHONE to your number with country code, no + or spaces
 *    e.g. 2348012345678  (Nigeria +234, then number without leading 0)
 */

const BASE = "https://api.callmebot.com/whatsapp.php";

export async function sendWhatsApp(message: string): Promise<void> {
  const phone  = process.env.ADMIN_WHATSAPP_PHONE;
  const apikey = process.env.CALLMEBOT_API_KEY;

  if (!phone || !apikey) {
    console.warn("[whatsapp] ADMIN_WHATSAPP_PHONE or CALLMEBOT_API_KEY not set — skipping.");
    return;
  }

  const url = `${BASE}?phone=${encodeURIComponent(phone)}&apikey=${encodeURIComponent(apikey)}&text=${encodeURIComponent(message)}`;

  try {
    const res = await fetch(url, { method: "GET", signal: AbortSignal.timeout(8000) });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      console.error(`[whatsapp] CallMeBot error ${res.status}:`, body.slice(0, 200));
    }
  } catch (err) {
    console.error("[whatsapp] Failed to send WhatsApp message:", err);
  }
}

// ── Message builders ──────────────────────────────────────────────────────────

export function newOrderMessage(opts: {
  orderRef:  string;
  name:      string;
  total:     number;
  items:     { name: string; quantity: number; variants?: Record<string, string> }[];
  city:      string;
  state:     string;
}): string {
  const itemLines = opts.items
    .map((i) => {
      const v = i.variants && Object.keys(i.variants).length
        ? " (" + Object.entries(i.variants).map(([k, v]) => `${k}: ${v}`).join(", ") + ")"
        : "";
      return `  • ${i.name}${v} x${i.quantity}`;
    })
    .join("\n");

  return [
    `🛍️ *New Order Received!*`,
    ``,
    `*Ref:* ${opts.orderRef}`,
    `*Customer:* ${opts.name}`,
    `*Location:* ${opts.city}, ${opts.state}`,
    `*Total:* ₦${opts.total.toLocaleString("en-NG", { minimumFractionDigits: 2 })}`,
    ``,
    `*Items:*`,
    itemLines,
    ``,
    `Login to admin to manage this order.`,
  ].join("\n");
}

export function orderStatusMessage(opts: {
  orderRef: string;
  name:     string;
  status:   string;
}): string {
  const emoji: Record<string, string> = {
    processing: "⚙️", shipped: "🚚", delivered: "✅",
    cancelled: "❌", refunded: "💰",
  };
  const e = emoji[opts.status] ?? "📦";
  return [
    `${e} *Order Status Updated*`,
    ``,
    `*Ref:* ${opts.orderRef}`,
    `*Customer:* ${opts.name}`,
    `*New Status:* ${opts.status.toUpperCase()}`,
  ].join("\n");
}

export function newBookingMessage(opts: {
  bookingRef: string;
  name:       string;
  service:    string;
  date:       string;
  time:       string;
  location:   string;
}): string {
  return [
    `📅 *New Booking Request*`,
    ``,
    `*Ref:* ${opts.bookingRef}`,
    `*Name:* ${opts.name}`,
    `*Service:* ${opts.service}`,
    `*Date:* ${opts.date} at ${opts.time}`,
    `*Location:* ${opts.location}`,
  ].join("\n");
}

export function newContactMessage(opts: {
  name:    string;
  email:   string;
  subject: string;
}): string {
  return [
    `📩 *New Contact Enquiry*`,
    ``,
    `*Name:* ${opts.name}`,
    `*Email:* ${opts.email}`,
    `*Subject:* ${opts.subject}`,
  ].join("\n");
}

export function newJobApplicationMessage(opts: {
  appRef:   string;
  name:     string;
  position: string;
}): string {
  return [
    `📋 *New Job Application*`,
    ``,
    `*Ref:* ${opts.appRef}`,
    `*Applicant:* ${opts.name}`,
    `*Position:* ${opts.position}`,
  ].join("\n");
}
