"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/src/lib/supabase/client";
import { toast } from "sonner";
import { AdminField, adminInput, SaveButton } from "./admin-ui";

export function BlogCategoryForm() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) { toast.error("Name is required."); return; }
    setLoading(true);
    const sb = createClient();
    const { error } = await (sb.from("blog_categories" as never) as ReturnType<typeof sb.from>)
      .insert({ name, slug } as never);
    setLoading(false);
    if (error) { toast.error("Failed: " + (error as { message: string }).message); return; }
    toast.success("Category created.");
    setName("");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#D1E4F5] p-6 space-y-4">
      <AdminField label="Category Name" required>
        <input className={adminInput} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Healthy Living" />
      </AdminField>
      <AdminField label="Slug (auto-generated)" hint="Used in the category URL">
        <input className={adminInput} value={slug} readOnly />
      </AdminField>
      <SaveButton loading={loading} label="Create Category" />
    </form>
  );
}
