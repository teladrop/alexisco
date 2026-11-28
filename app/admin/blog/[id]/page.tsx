export const instant = false;

import { createServiceClient } from "@/src/lib/supabase/server";
import type { BlogPostRow, BlogCategoryRow } from "@/src/lib/supabase/types";
import { notFound } from "next/navigation";
import { BlogForm } from "@/src/components/admin/blog-form";
import { AdminPageHeader } from "@/src/components/admin/admin-ui";
import { FileText } from "lucide-react";

export default async function EditBlogPage({ params }: PageProps<"/admin/blog/[id]">) {
  const { id } = await params;
  const sb = createServiceClient();

  const [{ data: pRaw }, { data: cRaw }] = await Promise.all([
    (sb.from("blog_posts" as never) as ReturnType<typeof sb.from>).select("*").eq("id", id).single(),
    (sb.from("blog_categories" as never) as ReturnType<typeof sb.from>).select("slug, name").order("sort_order"),
  ]);

  const post = pRaw as BlogPostRow | null;
  const cats = (cRaw ?? []) as Pick<BlogCategoryRow, "slug"|"name">[];
  if (!post) notFound();

  const initial = {
    id: post.id, slug: post.slug, title: post.title,
    excerpt: post.excerpt ?? "", content: post.content ?? "",
    image_url: post.image_url ?? "", category: post.category,
    author: post.author,
    published_at: post.published_at ? new Date(post.published_at).toISOString().split("T")[0] : "",
    featured: post.featured, published: post.published,
  };

  return (
    <div>
      <AdminPageHeader title={`Edit: ${post.title}`} icon={FileText} />
      <BlogForm initial={initial} categories={cats} />
    </div>
  );
}
