"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AdminField, adminInput, adminTextarea, adminSelect, SaveButton } from "./admin-ui";

interface BlogData {
  id?: string;
  slug: string; title: string; excerpt: string; content: string;
  image_url: string; category: string; author: string;
  published_at: string; featured: boolean; published: boolean;
}

const EMPTY: BlogData = {
  slug:"", title:"", excerpt:"", content:"", image_url:"",
  category:"", author:"Alexis & Co Team",
  published_at: new Date().toISOString().split("T")[0],
  featured: false, published: true,
};

export function BlogForm({ initial, categories }: {
  initial?: Partial<BlogData> & { id?: string };
  categories: { slug: string; name: string }[];
}) {
  const [data, setData] = useState<BlogData>({ ...EMPTY, ...initial });
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const isEdit = !!initial?.id;

  function set(key: keyof BlogData, value: unknown) {
    setData((d) => ({ ...d, [key]: value }));
  }

  function handleTitleChange(title: string) {
    setData((d) => ({
      ...d, title,
      slug: d.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!data.title || !data.slug || !data.category) {
      toast.error("Title, slug and category are required."); return;
    }
    setLoading(true);

    const payload = {
      ...(isEdit ? { id: initial!.id } : {}),
      slug: data.slug, title: data.title, excerpt: data.excerpt,
      content: data.content,
      image_url: data.image_url || null,
      category: data.category, author: data.author,
      published_at: data.published_at ? new Date(data.published_at).toISOString() : null,
      featured: data.featured, published: data.published,
    };

    const res = await fetch("/api/admin/blog", {
      method: isEdit ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    setLoading(false);

    if (!res.ok) { toast.error("Save failed: " + (json.error ?? "Unknown error")); return; }
    toast.success(isEdit ? "Post updated." : "Post published.");
    router.push("/admin/blog");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">

      {/* Meta */}
      <div className="bg-white rounded-2xl border border-[#D1E4F5] p-4 sm:p-6">
        <h2 className="font-semibold text-[#082C63] mb-4 sm:mb-5 pb-3 border-b border-[#EAF4FC] text-sm sm:text-base">Post Details</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          <AdminField label="Title" required className="sm:col-span-2">
            <input className={adminInput} value={data.title} onChange={(e) => handleTitleChange(e.target.value)} />
          </AdminField>
          <AdminField label="Slug" required hint="URL path — auto-generated from title">
            <input className={adminInput} value={data.slug} onChange={(e) => set("slug", e.target.value)} />
          </AdminField>
          <AdminField label="Category" required>
            <select className={adminSelect} value={data.category} onChange={(e) => set("category", e.target.value)}>
              <option value="">Select category</option>
              {categories.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}
            </select>
          </AdminField>
          <AdminField label="Author">
            <input className={adminInput} value={data.author} onChange={(e) => set("author", e.target.value)} />
          </AdminField>
          <AdminField label="Publish Date">
            <input type="date" className={adminInput} value={data.published_at}
              onChange={(e) => set("published_at", e.target.value)} />
          </AdminField>
          <AdminField label="Featured Image URL" hint="Paste a public image URL" className="sm:col-span-2">
            <input className={adminInput} placeholder="https://..." value={data.image_url}
              onChange={(e) => set("image_url", e.target.value)} />
            {data.image_url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={data.image_url} alt="preview" className="mt-2 h-28 w-auto rounded-xl object-cover" />
            )}
          </AdminField>
          <div className="flex gap-6 items-center">
            <label className="flex items-center gap-2 text-sm font-medium text-[#14243D] cursor-pointer">
              <input type="checkbox" checked={data.featured} onChange={(e) => set("featured", e.target.checked)} className="w-4 h-4 rounded" />
              Featured Post
            </label>
            <label className="flex items-center gap-2 text-sm font-medium text-[#14243D] cursor-pointer">
              <input type="checkbox" checked={data.published} onChange={(e) => set("published", e.target.checked)} className="w-4 h-4 rounded" />
              Published
            </label>
          </div>
        </div>
      </div>

      {/* Excerpt */}
      <div className="bg-white rounded-2xl border border-[#D1E4F5] p-4 sm:p-6">
        <h2 className="font-semibold text-[#082C63] mb-4 sm:mb-5 pb-3 border-b border-[#EAF4FC] text-sm sm:text-base">Excerpt</h2>
        <AdminField label="Short description shown on listing pages">
          <textarea className={adminTextarea} rows={3} value={data.excerpt}
            onChange={(e) => set("excerpt", e.target.value)} />
        </AdminField>
      </div>

      {/* Content */}
      <div className="bg-white rounded-2xl border border-[#D1E4F5] p-4 sm:p-6">
        <h2 className="font-semibold text-[#082C63] mb-4 sm:mb-5 pb-3 border-b border-[#EAF4FC] text-sm sm:text-base">Article Content</h2>
        <AdminField label="Content (Markdown)" hint="## Heading  |  **bold**  |  - list item  |  [link](url)">
          <textarea
            className={adminTextarea}
            rows={22}
            value={data.content}
            onChange={(e) => set("content", e.target.value)}
            style={{ fontFamily: "ui-monospace, monospace", fontSize: "0.875rem", lineHeight: "1.6" }}
          />
        </AdminField>
      </div>

      <div className="flex gap-3">
        <SaveButton loading={loading} label={isEdit ? "Update Post" : "Publish Post"} />
        <button type="button" onClick={() => router.back()}
          className="px-6 h-10 border border-[#D1E4F5] rounded-xl text-sm font-semibold text-[#64748B] hover:bg-[#F7F9FC] transition-colors">
          Cancel
        </button>
      </div>
    </form>
  );
}
