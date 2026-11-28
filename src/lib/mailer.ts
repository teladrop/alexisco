import nodemailer from "nodemailer";

// ── Brevo SMTP transport ──────────────────────────────────────────────────────
function createTransport() {
  return nodemailer.createTransport({
    host:   "smtp-relay.brevo.com",
    port:   587,
    secure: false,
    auth: {
      user: process.env.BREVO_SMTP_USER!,
      pass: process.env.BREVO_SMTP_KEY!,
    },
  });
}

const FROM_NAME  = "Alexis & Co";
const FROM_EMAIL = process.env.BREVO_FROM_EMAIL ?? "noreply@alexisandco.com";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "admin@alexisandco.com";
const BRAND_COLOR = "#082C63";
const ACCENT      = "#0878D1";

// ── Shared layout wrapper ─────────────────────────────────────────────────────
function layout(title: string, body: string) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${title}</title>
</head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:40px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(8,44,99,0.10);">

        <!-- Header -->
        <tr>
          <td style="background:${BRAND_COLOR};padding:32px 40px;text-align:center;">
            <div style="display:inline-flex;align-items:center;gap:10px;">
              <div style="width:40px;height:40px;background:#ffffff;border-radius:10px;display:inline-block;text-align:center;line-height:40px;">
                <span style="font-family:Georgia,serif;font-weight:bold;font-size:20px;color:${BRAND_COLOR};">A</span>
              </div>
              <span style="font-family:Georgia,serif;font-size:22px;font-weight:bold;color:#ffffff;vertical-align:middle;margin-left:10px;">Alexis &amp; Co</span>
            </div>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="padding:40px 40px 32px;">
            ${body}
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background:#f8fafc;border-top:1px solid #e2e8f0;padding:24px 40px;text-align:center;">
            <p style="margin:0 0 6px;font-size:13px;color:#64748b;">© ${new Date().getFullYear()} Alexis &amp; Co. All rights reserved.</p>
            <p style="margin:0;font-size:12px;color:#94a3b8;">This email was sent automatically — please do not reply directly.</p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

// ── Helper pieces ─────────────────────────────────────────────────────────────
function heading(text: string) {
  return `<h1 style="margin:0 0 8px;font-family:Georgia,serif;font-size:26px;color:${BRAND_COLOR};">${text}</h1>`;
}
function subheading(text: string) {
  return `<p style="margin:0 0 24px;font-size:15px;color:#64748b;">${text}</p>`;
}
function divider() {
  return `<hr style="border:none;border-top:1px solid #e2e8f0;margin:24px 0;" />`;
}
function badge(text: string, color = ACCENT) {
  return `<span style="display:inline-block;padding:4px 14px;background:${color};color:#fff;border-radius:999px;font-size:12px;font-weight:600;letter-spacing:0.05em;">${text}</span>`;
}
function infoRow(label: string, value: string) {
  return `<tr>
    <td style="padding:8px 0;font-size:13px;color:#64748b;font-weight:600;width:140px;vertical-align:top;">${label}</td>
    <td style="padding:8px 0;font-size:14px;color:#1e293b;">${value}</td>
  </tr>`;
}
function ctaButton(text: string, href: string) {
  return `<div style="text-align:center;margin:28px 0;">
    <a href="${href}" style="display:inline-block;padding:14px 32px;background:${BRAND_COLOR};color:#ffffff;text-decoration:none;border-radius:10px;font-size:15px;font-weight:700;font-family:'Segoe UI',Arial,sans-serif;">${text}</a>
  </div>`;
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. ORDER CONFIRMED (to customer)
// ─────────────────────────────────────────────────────────────────────────────
export interface OrderConfirmedData {
  firstName:   string;
  email:       string;
  orderRef:    string;
  paystackRef: string;
  items:       { name: string; quantity: number; price: number; variants?: Record<string, string> }[];
  subtotal:    number;
  deliveryFee: number;
  total:       number;
  address:     string;
  city:        string;
  state:       string;
}

export async function sendOrderConfirmed(data: OrderConfirmedData) {
  const itemRows = data.items.map((item) => {
    const variantStr = item.variants && Object.keys(item.variants).length
      ? Object.entries(item.variants).map(([k, v]) => `${k}: ${v}`).join(" · ")
      : "";
    return `<tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:12px 0;">
        <p style="margin:0;font-size:14px;font-weight:600;color:#1e293b;">${item.name}</p>
        ${variantStr ? `<p style="margin:2px 0 0;font-size:12px;color:#64748b;">${variantStr}</p>` : ""}
      </td>
      <td style="padding:12px 0;font-size:13px;color:#64748b;text-align:center;">×${item.quantity}</td>
      <td style="padding:12px 0;font-size:14px;font-weight:600;color:${BRAND_COLOR};text-align:right;">₦${(item.price * item.quantity).toLocaleString("en-NG", { minimumFractionDigits: 2 })}</td>
    </tr>`;
  }).join("");

  const body = `
    ${heading("Order Confirmed! 🎉")}
    ${subheading(`Hi ${data.firstName}, thank you for shopping with Alexis &amp; Co. Your payment was successful and your order is being prepared.`)}

    <div style="background:#f0f9ff;border:1px solid #bae6fd;border-radius:10px;padding:16px 20px;margin-bottom:24px;">
      <p style="margin:0 0 4px;font-size:12px;font-weight:700;color:#0369a1;text-transform:uppercase;letter-spacing:0.08em;">Order Reference</p>
      <p style="margin:0;font-size:22px;font-weight:800;font-family:monospace;color:${BRAND_COLOR};">${data.orderRef}</p>
      <p style="margin:4px 0 0;font-size:11px;color:#64748b;">Keep this reference number for tracking your order.</p>
    </div>

    <p style="font-size:14px;font-weight:700;color:${BRAND_COLOR};margin:0 0 12px;">Items Ordered</p>
    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:4px;">
      ${itemRows}
    </table>
    ${divider()}
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr><td style="font-size:13px;color:#64748b;padding:4px 0;">Subtotal</td><td style="font-size:13px;color:#1e293b;text-align:right;">₦${data.subtotal.toLocaleString("en-NG", { minimumFractionDigits: 2 })}</td></tr>
      <tr><td style="font-size:13px;color:#64748b;padding:4px 0;">Delivery</td><td style="font-size:13px;color:#1e293b;text-align:right;">${data.deliveryFee === 0 ? '<span style="color:#16a34a;font-weight:600;">Free</span>' : `₦${data.deliveryFee.toLocaleString("en-NG", { minimumFractionDigits: 2 })}`}</td></tr>
      <tr><td style="font-size:15px;font-weight:700;color:${BRAND_COLOR};padding:8px 0 4px;border-top:1px solid #e2e8f0;">Total Paid</td><td style="font-size:15px;font-weight:700;color:${BRAND_COLOR};text-align:right;border-top:1px solid #e2e8f0;padding-top:8px;">₦${data.total.toLocaleString("en-NG", { minimumFractionDigits: 2 })}</td></tr>
    </table>
    ${divider()}
    <p style="font-size:14px;font-weight:700;color:${BRAND_COLOR};margin:0 0 12px;">Delivery Address</p>
    <p style="margin:0;font-size:14px;color:#1e293b;line-height:1.7;">${data.address}<br/>${data.city}, ${data.state}</p>
    ${divider()}
    <div style="background:#f8fafc;border-radius:10px;padding:16px 20px;">
      <p style="margin:0 0 10px;font-size:13px;font-weight:700;color:${BRAND_COLOR};">What Happens Next</p>
      <p style="margin:0 0 6px;font-size:13px;color:#475569;">✅ &nbsp;Your order has been confirmed and payment received.</p>
      <p style="margin:0 0 6px;font-size:13px;color:#475569;">📦 &nbsp;We will pack and prepare your items within 1–2 business days.</p>
      <p style="margin:0;font-size:13px;color:#475569;">🚚 &nbsp;You will receive a shipping update when your order is on its way.</p>
    </div>`;

  const html = layout(`Order Confirmed — ${data.orderRef}`, body);

  const transport = createTransport();
  await transport.sendMail({
    from:    `"${FROM_NAME}" <${FROM_EMAIL}>`,
    to:      data.email,
    subject: `✅ Order Confirmed — ${data.orderRef} | Alexis & Co`,
    html,
  });

  // Notify admin
  await transport.sendMail({
    from:    `"${FROM_NAME}" <${FROM_EMAIL}>`,
    to:      ADMIN_EMAIL,
    subject: `🛍️ New Order — ${data.orderRef} (₦${data.total.toLocaleString("en-NG", { minimumFractionDigits: 2 })})`,
    html: layout(`New Order — ${data.orderRef}`, `
      ${heading(`New Order Received`)}
      ${subheading(`${data.firstName} just placed an order worth ₦${data.total.toLocaleString("en-NG", { minimumFractionDigits: 2 })}.`)}
      <table width="100%" cellpadding="0" cellspacing="0">
        ${infoRow("Order Ref", `<strong>${data.orderRef}</strong>`)}
        ${infoRow("Customer", data.firstName)}
        ${infoRow("Email", data.email)}
        ${infoRow("Address", `${data.address}, ${data.city}, ${data.state}`)}
        ${infoRow("Total", `₦${data.total.toLocaleString("en-NG", { minimumFractionDigits: 2 })}`)}
        ${infoRow("Items", data.items.map(i => `${i.name} ×${i.quantity}`).join(", "))}
      </table>
    `),
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. ORDER STATUS UPDATE (to customer) — shipped / delivered / cancelled etc.
// ─────────────────────────────────────────────────────────────────────────────
export interface OrderStatusData {
  firstName:   string;
  email:       string;
  orderRef:    string;
  status:      string;
}

const STATUS_META: Record<string, { emoji: string; title: string; message: string; color: string }> = {
  processing: { emoji: "⚙️",  title: "Order Being Processed",      color: "#7c3aed", message: "Great news! Your order is now being processed and packed with care." },
  shipped:    { emoji: "🚚",  title: "Your Order Is On Its Way!",   color: "#0891b2", message: "Your order has been handed to our delivery partner and is on its way to you. Expect it within 2–5 business days." },
  delivered:  { emoji: "🎉",  title: "Order Delivered!",            color: "#16a34a", message: "Your order has been delivered. We hope you love your purchase! If you have any issues, please contact us." },
  cancelled:  { emoji: "❌",  title: "Order Cancelled",             color: "#dc2626", message: "Your order has been cancelled. If you did not request this, please contact us immediately." },
  refunded:   { emoji: "💰",  title: "Refund Processed",            color: "#d97706", message: "Your refund has been processed. It may take 3–5 business days to reflect in your account." },
};

export async function sendOrderStatusUpdate(data: OrderStatusData) {
  const meta = STATUS_META[data.status];
  if (!meta) return; // Don't send for unknown statuses

  const body = `
    ${heading(`${meta.emoji} ${meta.title}`)}
    ${subheading(`Hi ${data.firstName}, here is an update on your order.`)}

    <div style="background:#f8fafc;border-left:4px solid ${meta.color};border-radius:0 10px 10px 0;padding:16px 20px;margin-bottom:24px;">
      <p style="margin:0 0 4px;font-size:12px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:0.08em;">Order Reference</p>
      <p style="margin:0 0 12px;font-size:18px;font-weight:800;font-family:monospace;color:${BRAND_COLOR};">${data.orderRef}</p>
      <p style="margin:0 0 8px;">
        <span style="display:inline-block;padding:4px 14px;background:${meta.color};color:#fff;border-radius:999px;font-size:12px;font-weight:700;text-transform:uppercase;">${data.status}</span>
      </p>
      <p style="margin:8px 0 0;font-size:14px;color:#475569;line-height:1.6;">${meta.message}</p>
    </div>

    <div style="background:#f0f9ff;border-radius:10px;padding:16px 20px;">
      <p style="margin:0;font-size:13px;color:#0369a1;">Questions about your order? Reply to this email or visit our website.</p>
    </div>`;

  const transport = createTransport();
  await transport.sendMail({
    from:    `"${FROM_NAME}" <${FROM_EMAIL}>`,
    to:      data.email,
    subject: `${meta.emoji} ${meta.title} — ${data.orderRef} | Alexis & Co`,
    html:    layout(meta.title, body),
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. JOB APPLICATION RECEIVED (to applicant + admin)
// ─────────────────────────────────────────────────────────────────────────────
export interface JobApplicationData {
  fullName:   string;
  email:      string;
  position:   string;
  appRef:     string;
}

export async function sendJobApplicationReceived(data: JobApplicationData) {
  const body = `
    ${heading("Application Received 👋")}
    ${subheading(`Hi ${data.fullName}, thank you for applying to Alexis &amp; Co.`)}

    <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:16px 20px;margin-bottom:24px;">
      <p style="margin:0 0 4px;font-size:12px;font-weight:700;color:#15803d;text-transform:uppercase;letter-spacing:0.08em;">Application Reference</p>
      <p style="margin:0;font-size:20px;font-weight:800;font-family:monospace;color:${BRAND_COLOR};">${data.appRef}</p>
    </div>

    <table width="100%" cellpadding="0" cellspacing="0">
      ${infoRow("Position", `<strong>${data.position}</strong>`)}
      ${infoRow("Applicant", data.fullName)}
    </table>

    ${divider()}

    <p style="font-size:14px;color:#475569;line-height:1.7;">
      We have received your application and our team will review it carefully. 
      If your profile matches what we are looking for, we will reach out to schedule an interview.
    </p>
    <p style="font-size:14px;color:#475569;line-height:1.7;margin-top:12px;">
      This process typically takes <strong>5–10 business days</strong>. We appreciate your patience.
    </p>

    <div style="background:#f8fafc;border-radius:10px;padding:16px 20px;margin-top:24px;">
      <p style="margin:0;font-size:13px;color:#64748b;">Keep your reference number handy: <strong style="color:${BRAND_COLOR};font-family:monospace;">${data.appRef}</strong></p>
    </div>`;

  const transport = createTransport();

  // Email to applicant
  await transport.sendMail({
    from:    `"${FROM_NAME}" <${FROM_EMAIL}>`,
    to:      data.email,
    subject: `✅ Application Received — ${data.position} | Alexis & Co`,
    html:    layout("Application Received", body),
  });

  // Notify admin
  await transport.sendMail({
    from:    `"${FROM_NAME}" <${FROM_EMAIL}>`,
    to:      ADMIN_EMAIL,
    subject: `📋 New Job Application — ${data.position} (${data.appRef})`,
    html: layout("New Job Application", `
      ${heading("New Application Received")}
      ${subheading(`Someone just applied for the ${data.position} position.`)}
      <table width="100%" cellpadding="0" cellspacing="0">
        ${infoRow("Ref",      `<strong>${data.appRef}</strong>`)}
        ${infoRow("Name",     data.fullName)}
        ${infoRow("Email",    data.email)}
        ${infoRow("Position", data.position)}
      </table>
    `),
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. CONTACT FORM (to sender + admin)
// ─────────────────────────────────────────────────────────────────────────────
export interface ContactFormData {
  fullName: string;
  email:    string;
  phone?:   string;
  subject:  string;
  message:  string;
}

export async function sendContactFormReceived(data: ContactFormData) {
  const body = `
    ${heading("Message Received 💬")}
    ${subheading(`Hi ${data.fullName}, thank you for reaching out to Alexis &amp; Co.`)}

    <p style="font-size:14px;color:#475569;line-height:1.7;">
      We have received your message and will get back to you within <strong>24–48 hours</strong>.
    </p>

    ${divider()}

    <p style="font-size:14px;font-weight:700;color:${BRAND_COLOR};margin:0 0 12px;">Your Message</p>
    <table width="100%" cellpadding="0" cellspacing="0">
      ${infoRow("Subject", data.subject)}
      ${data.phone ? infoRow("Phone", data.phone) : ""}
    </table>
    <div style="background:#f8fafc;border-left:3px solid ${ACCENT};border-radius:0 8px 8px 0;padding:14px 18px;margin-top:16px;">
      <p style="margin:0;font-size:14px;color:#1e293b;line-height:1.7;">${data.message.replace(/\n/g, "<br/>")}</p>
    </div>

    <div style="background:#f0f9ff;border-radius:10px;padding:16px 20px;margin-top:24px;">
      <p style="margin:0;font-size:13px;color:#0369a1;">In the meantime, feel free to browse our website for the latest products and updates.</p>
    </div>`;

  const transport = createTransport();

  // Email to sender
  await transport.sendMail({
    from:    `"${FROM_NAME}" <${FROM_EMAIL}>`,
    to:      data.email,
    subject: `💬 We got your message — ${data.subject} | Alexis & Co`,
    html:    layout("Message Received", body),
  });

  // Notify admin
  await transport.sendMail({
    from:    `"${FROM_NAME}" <${FROM_EMAIL}>`,
    to:      ADMIN_EMAIL,
    subject: `📩 New Contact Form — ${data.subject} (from ${data.fullName})`,
    html: layout("New Contact Enquiry", `
      ${heading("New Contact Enquiry")}
      ${subheading("Someone just submitted the contact form.")}
      <table width="100%" cellpadding="0" cellspacing="0">
        ${infoRow("Name",    data.fullName)}
        ${infoRow("Email",   data.email)}
        ${data.phone ? infoRow("Phone", data.phone) : ""}
        ${infoRow("Subject", data.subject)}
      </table>
      ${divider()}
      <div style="background:#f8fafc;border-left:3px solid ${ACCENT};border-radius:0 8px 8px 0;padding:14px 18px;">
        <p style="margin:0;font-size:14px;color:#1e293b;line-height:1.7;">${data.message.replace(/\n/g, "<br/>")}</p>
      </div>
    `),
  });
}
