export const instant = false;

import { createServiceClient } from "@/src/lib/supabase/server";
import type { BlogCategoryRow } from "@/src/lib/supabase/types";
import { BlogForm } from "@/src/components/admin/blog-form";
import { AdminPageHeader } from "@/src/components/admin/admin-ui";
import { FileText } from "lucide-react";

export default async function NewBlogPage() {
  const sb = createServiceClient();
  const { data } = await (sb.from("blog_categories" as never) as ReturnType<typeof sb.from>)
    .select("slug, name").order("sort_order");
  const cats = (data ?? []) as Pick<BlogCategoryRow, "slug"|"name">[];
  return (
    <div>
      <AdminPageHeader title="Write New Post" icon={FileText} />
      <BlogForm categories={cats} />
    </div>
  );
}

