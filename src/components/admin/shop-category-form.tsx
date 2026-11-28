"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/src/lib/supabase/client";
import { toast } from "sonner";
import { AdminField, adminInput, adminTextarea, SaveButton } from "./admin-ui";

export function ShopCategoryForm() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) { toast.error("Name is required."); return; }
    setLoading(true);
    const sb = createClient();
    const { error } = await (sb.from("shop_categories" as never) as ReturnType<typeof sb.from>)
      .insert({ name, slug, description, image_url: imageUrl || null } as never);
    setLoading(false);
    if (error) { toast.error("Failed: " + (error as { message: string }).message); return; }
    toast.success("Category created.");
    setName(""); setDescription(""); setImageUrl("");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#D1E4F5] p-6 space-y-4">
      <AdminField label="Category Name" required>
        <input className={adminInput} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Home Comfort" />
      </AdminField>
      <AdminField label="Slug (auto-generated)">
        <input className={adminInput} value={slug} readOnly />
      </AdminField>
      <AdminField label="Description">
        <textarea className={adminTextarea} rows={3} value={description}
          onChange={(e) => setDescription(e.target.value)} placeholder="Short description for this category" />
      </AdminField>
      <AdminField label="Image URL" hint="Paste a public image URL">
        <input className={adminInput} value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://..." />
      </AdminField>
      <SaveButton loading={loading} label="Create Category" />
    </form>
  );
}
