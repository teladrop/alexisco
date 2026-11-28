export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

// ─── Existing rows ────────────────────────────────────────────────────────────
export interface ContactEnquiryRow {
  id: string; created_at: string;
  full_name: string; email: string; phone: string | null;
  subject: string; message: string;
  status: "new" | "read" | "replied";
}
export interface BookingRequestRow {
  id: string; created_at: string; booking_ref: string;
  full_name: string; email: string; phone: string; service: string;
  property_type: string; property_size: string;
  preferred_date: string; preferred_time: string;
  location: string; instructions: string | null;
  status: "pending" | "confirmed" | "completed" | "cancelled";
}
export interface JobApplicationRow {
  id: string; created_at: string; app_ref: string;
  full_name: string; email: string; phone: string;
  applicant_location: string; position: string; employment_type: string;
  availability: string; experience: string; why_us: string;
  education: string; skills: string;
  referee_contacts: string | null; cv_url: string | null;
  status: "received" | "reviewing" | "shortlisted" | "rejected" | "hired";
}
export interface NewsletterSubscriberRow {
  id: string; created_at: string; email: string;
  status: "active" | "unsubscribed";
}
export interface ShopOrderRow {
  id: string; created_at: string; order_ref: string; paystack_ref: string;
  first_name: string; last_name: string; email: string; phone: string;
  delivery_address: string; city: string; state: string;
  items: Json; subtotal: number; delivery_fee: number; total: number;
  status: "pending" | "paid" | "processing" | "shipped" | "delivered" | "cancelled" | "refunded";
  paid_at: string | null;
}

// ─── New rows ─────────────────────────────────────────────────────────────────
export interface ShopCategoryRow {
  id: string; created_at: string;
  slug: string; name: string; description: string;
  image_url: string | null; sort_order: number;
}
export interface ShopProductRow {
  id: string; created_at: string; updated_at: string;
  slug: string; name: string; tagline: string; description: string;
  category_slug: string; price: number; compare_price: number | null;
  badge: "Bestseller" | "New" | "Sale" | null;
  images: Json; variants: Json; features: Json; specs: Json;
  in_stock: boolean; rating: number; review_count: number;
  related_slugs: Json; published: boolean;
}
export interface BlogCategoryRow {
  id: string; created_at: string;
  slug: string; name: string; sort_order: number;
}
export interface BlogPostRow {
  id: string; created_at: string; updated_at: string;
  slug: string; title: string; excerpt: string; content: string;
  image_url: string | null; category: string; author: string;
  published_at: string | null; featured: boolean; published: boolean;
}

// ─── Insert types ─────────────────────────────────────────────────────────────
export type ContactEnquiryInsert  = Omit<ContactEnquiryRow,  "id"|"created_at"|"status"> & { status?: ContactEnquiryRow["status"] };
export type BookingRequestInsert  = Omit<BookingRequestRow,  "id"|"created_at"|"status"> & { status?: BookingRequestRow["status"] };
export type JobApplicationInsert  = Omit<JobApplicationRow,  "id"|"created_at"|"status"> & { status?: JobApplicationRow["status"] };
export type NewsletterInsert      = Omit<NewsletterSubscriberRow,"id"|"created_at"|"status"> & { status?: NewsletterSubscriberRow["status"] };
export type ShopOrderInsert       = Omit<ShopOrderRow,       "id"|"created_at"> & { paid_at?: string };
export type ShopCategoryInsert    = Omit<ShopCategoryRow,    "id"|"created_at">;
export type ShopProductInsert     = Omit<ShopProductRow,     "id"|"created_at"|"updated_at">;
export type BlogCategoryInsert    = Omit<BlogCategoryRow,    "id"|"created_at">;
export type BlogPostInsert        = Omit<BlogPostRow,        "id"|"created_at"|"updated_at">;

// ─── Database map ─────────────────────────────────────────────────────────────
export interface Database {
  public: {
    Tables: {
      contact_enquiries:      { Row: ContactEnquiryRow;     Insert: ContactEnquiryInsert;  Update: Partial<ContactEnquiryInsert>; };
      booking_requests:       { Row: BookingRequestRow;     Insert: BookingRequestInsert;  Update: Partial<BookingRequestInsert>; };
      job_applications:       { Row: JobApplicationRow;     Insert: JobApplicationInsert;  Update: Partial<JobApplicationInsert>; };
      newsletter_subscribers: { Row: NewsletterSubscriberRow; Insert: NewsletterInsert;    Update: Partial<NewsletterInsert>; };
      shop_orders:            { Row: ShopOrderRow;          Insert: ShopOrderInsert;       Update: Partial<ShopOrderInsert>; };
      shop_categories:        { Row: ShopCategoryRow;       Insert: ShopCategoryInsert;    Update: Partial<ShopCategoryInsert>; };
      shop_products:          { Row: ShopProductRow;        Insert: ShopProductInsert;     Update: Partial<ShopProductInsert>; };
      blog_categories:        { Row: BlogCategoryRow;       Insert: BlogCategoryInsert;    Update: Partial<BlogCategoryInsert>; };
      blog_posts:             { Row: BlogPostRow;           Insert: BlogPostInsert;        Update: Partial<BlogPostInsert>; };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}
