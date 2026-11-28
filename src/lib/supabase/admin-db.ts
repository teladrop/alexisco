/**
 * Typed admin DB helpers.
 * Wraps createServiceClient with explicit table casts to avoid Supabase
 * generic inference resolving to `never` on new tables.
 */
import { createServiceClient } from "./server";
import type {
  ContactEnquiryRow, BookingRequestRow, JobApplicationRow,
  NewsletterSubscriberRow, ShopOrderRow,
  ShopCategoryRow, ShopProductRow, BlogCategoryRow, BlogPostRow,
} from "./types";

type AnyClient = ReturnType<typeof createServiceClient>;

function tbl<T>(sb: AnyClient, table: string) {
  return sb.from(table as never) as unknown as {
    select: (cols?: string, opts?: object) => Promise<{ data: T[] | null; error: { message: string } | null; count?: number | null }>;
    insert: (row: Partial<T>) => Promise<{ error: { message: string } | null }>;
    update: (row: Partial<T>) => { eq: (col: string, val: string) => Promise<{ error: { message: string } | null }> };
    delete: () => { eq: (col: string, val: string) => Promise<{ error: { message: string } | null }> };
    eq:  (col: string, val: string) => { single: () => Promise<{ data: T | null; error: { message: string } | null }> };
  };
}

export function adminDb() {
  const sb = createServiceClient();
  return {
    contacts:      () => tbl<ContactEnquiryRow>(sb, "contact_enquiries"),
    bookings:      () => tbl<BookingRequestRow>(sb, "booking_requests"),
    applications:  () => tbl<JobApplicationRow>(sb, "job_applications"),
    orders:        () => tbl<ShopOrderRow>(sb, "shop_orders"),
    products:      () => tbl<ShopProductRow>(sb, "shop_products"),
    shopCats:      () => tbl<ShopCategoryRow>(sb, "shop_categories"),
    blogPosts:     () => tbl<BlogPostRow>(sb, "blog_posts"),
    blogCats:      () => tbl<BlogCategoryRow>(sb, "blog_categories"),
    raw:           () => sb,
  };
}
