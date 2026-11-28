export const instant = false;

import { createServiceClient } from "@/src/lib/supabase/server";
import type { BlogPostRow } from "@/src/lib/supabase/types";
import Link from "next/link";
import { FileText, Plus } from "lucide-react";
import { AdminPageHeader, StatusBadge } from "@/src/components/admin/admin-ui";
import { AdminDeleteButton } from "@/src/components/admin/admin-delete-button";

export default async function BlogPage() {
  const sb = createServiceClient();
  const { data } = await (sb.from("blog_posts" as never) as ReturnType<typeof sb.from>)
    .select("id, slug, title, category, author, published_at, featured, published")
    .order("created_at", { ascending: false });
  const posts = (data ?? []) as Pick<BlogPostRow,"id"|"slug"|"title"|"category"|"author"|"published_at"|"featured"|"published">[];

  return (
    <div>
      <AdminPageHeader title="Blog Posts" count={posts.length} icon={FileText}
        action={
          <Link href="/admin/blog/new"
            className="flex items-center gap-2 px-4 h-9 sm:h-10 bg-[#082C63] rounded-xl text-sm font-semibold hover:bg-[#0878D1] transition-colors whitespace-nowrap"
            style={{ color: "#ffffff" }}>
            <Plus className="w-4 h-4" /> Write Post
          </Link>
        }
      />

      {/* Mobile cards */}
      <div className="lg:hidden space-y-3">
        {posts.length === 0 && <p className="text-sm text-[#64748B] py-8 text-center">No blog posts yet.</p>}
        {posts.map((p) => (
          <div key={p.id} className="bg-white rounded-2xl border border-[#D1E4F5] p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-semibold text-sm text-[#14243D] line-clamp-2">{p.title}</p>
                <p className="text-xs text-[#64748B] font-mono mt-0.5">{p.slug}</p>
              </div>
              <StatusBadge status={p.published ? "published" : "draft"} />
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="bg-[#EAF4FC] text-[#0878D1] px-2 py-0.5 rounded-full font-medium">{p.category}</span>
              {p.featured && <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">Featured</span>}
              <span className="text-[#64748B]">{p.author}</span>
              {p.published_at && <span className="text-[#64748B]">{new Date(p.published_at).toLocaleDateString("en-GB")}</span>}
            </div>
            <div className="flex gap-2 pt-2 border-t border-[#EAF4FC]">
              <Link href={`/admin/blog/${p.id}`}
                className="px-3 h-8 text-xs font-semibold border border-[#D1E4F5] rounded-lg text-[#082C63] hover:bg-[#EAF4FC] transition-colors flex items-center">
                Edit
              </Link>
              <AdminDeleteButton id={p.id} table="blog_posts" label="Delete" />
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden lg:block bg-white rounded-2xl border border-[#D1E4F5] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[800px]">
            <thead>
              <tr className="border-b border-[#EAF4FC] bg-[#F7F9FC]">
                {["Title","Category","Author","Date","Featured","Status","Actions"].map((h) => (
                  <th key={h} className="px-4 py-3 text-xs font-semibold text-[#64748B] uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {posts.length === 0 && <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-[#64748B]">No blog posts yet.</td></tr>}
              {posts.map((p) => (
                <tr key={p.id} className="border-b border-[#EAF4FC] hover:bg-[#F7F9FC] transition-colors">
                  <td className="px-4 py-3"><div className="font-medium text-sm text-[#14243D] max-w-xs truncate">{p.title}</div><div className="text-xs text-[#64748B] font-mono">{p.slug}</div></td>
                  <td className="px-4 py-3 text-sm text-[#64748B]">{p.category}</td>
                  <td className="px-4 py-3 text-sm text-[#64748B]">{p.author}</td>
                  <td className="px-4 py-3 text-xs text-[#64748B] whitespace-nowrap">{p.published_at ? new Date(p.published_at).toLocaleDateString("en-GB") : "—"}</td>
                  <td className="px-4 py-3"><StatusBadge status={p.featured ? "active" : "draft"} /></td>
                  <td className="px-4 py-3"><StatusBadge status={p.published ? "published" : "draft"} /></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Link href={`/admin/blog/${p.id}`} className="px-3 h-8 text-xs font-semibold border border-[#D1E4F5] rounded-lg text-[#082C63] hover:bg-[#EAF4FC] transition-colors flex items-center">Edit</Link>
                      <AdminDeleteButton id={p.id} table="blog_posts" label="Delete" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
