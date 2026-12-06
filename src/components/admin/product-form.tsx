"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Plus, Trash2, Upload } from "lucide-react";
import { AdminField, adminInput, adminTextarea, adminSelect, SaveButton } from "./admin-ui";
import { VariantsEditor } from "./variants-editor";
import type { Variant } from "./variants-editor";

interface ProductImage { src: string; alt: string; }
interface Spec { label: string; value: string; }

interface ProductData {
  id?: string;
  slug: string; name: string; tagline: string; description: string;
  category_slug: string; price: string; compare_price: string;
  badge: string; images: ProductImage[]; variants: Variant[];
  features: string[]; specs: Spec[];
  in_stock: boolean; published: boolean; related_slugs: string[];
}

const BADGE_OPTIONS = ["Bestseller", "New", "Sale"] as const;

const BADGE_STYLES: Record<string, { bg: string; text: string; active: string }> = {
  Bestseller: { bg: "bg-amber-50 border-amber-200 text-amber-700", text: "text-amber-700", active: "bg-amber-500 border-amber-500 text-white" },
  New:        { bg: "bg-emerald-50 border-emerald-200 text-emerald-700", text: "text-emerald-700", active: "bg-emerald-600 border-emerald-600 text-white" },
  Sale:       { bg: "bg-red-50 border-red-200 text-red-600", text: "text-red-600", active: "bg-red-600 border-red-600 text-white" },
};

function BadgePicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const selected = value ? value.split(",").map((s) => s.trim()).filter(Boolean) : [];

  function toggle(badge: string) {
    const next = selected.includes(badge)
      ? selected.filter((b) => b !== badge)
      : [...selected, badge];
    onChange(next.join(","));
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {BADGE_OPTIONS.map((b) => {
          const on = selected.includes(b);
          const s  = BADGE_STYLES[b];
          return (
            <button
              key={b}
              type="button"
              onClick={() => toggle(b)}
              className={`px-4 py-1.5 rounded-full border-2 text-xs font-bold transition-all duration-150 ${on ? s.active : s.bg}`}
            >
              {on ? "✓ " : ""}{b}
            </button>
          );
        })}
      </div>
      {selected.length === 0 && (
        <p className="text-xs text-[#64748B]">No badge — click to add one or more.</p>
      )}
    </div>
  );
}

const EMPTY: ProductData = {
  slug:"", name:"", tagline:"", description:"", category_slug:"",
  price:"", compare_price:"", badge:"", images:[], variants:[],
  features:[], specs:[], in_stock:true, published:true, related_slugs:[],
};
};

export function ProductForm({ initial, categories }: {
  initial?: Partial<ProductData> & { id?: string };
  categories: { slug: string; name: string }[];
}) {
  const [data, setData] = useState<ProductData>({ ...EMPTY, ...initial });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const router = useRouter();
  const isEdit = !!initial?.id;

  function set(key: keyof ProductData, value: unknown) {
    setData((d) => ({ ...d, [key]: value }));
  }

  function handleNameChange(name: string) {
    setData((d) => ({
      ...d, name,
      slug: d.slug || name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    }));
  }

  async function uploadImage(file: File): Promise<string | null> {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload-image", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Upload failed");
      return json.url as string;
    } catch (err) {
      toast.error("Upload failed: " + (err instanceof Error ? err.message : "Unknown error"));
      return null;
    } finally {
      setUploading(false);
    }
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    for (const file of Array.from(e.target.files ?? [])) {
      const url = await uploadImage(file);
      if (url) set("images", [...data.images, { src: url, alt: data.name || file.name }]);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!data.name || !data.slug || !data.price || !data.category_slug) {
      toast.error("Name, slug, price and category are required."); return;
    }
    setLoading(true);

    const payload = {
      ...(isEdit ? { id: initial!.id } : {}),
      slug: data.slug, name: data.name, tagline: data.tagline,
      description: data.description, category_slug: data.category_slug,
      price: parseFloat(data.price),
      compare_price: data.compare_price ? parseFloat(data.compare_price) : null,
      badge: data.badge || null,
      images: data.images, variants: data.variants,
      features: data.features.filter(Boolean),
      specs: data.specs.filter((s) => s.label && s.value),
      in_stock: data.in_stock, published: data.published,
      related_slugs: data.related_slugs.filter(Boolean),
    };

    const res = await fetch("/api/admin/products", {
      method: isEdit ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    setLoading(false);

    if (!res.ok) { toast.error("Save failed: " + (json.error ?? "Unknown error")); return; }
    toast.success(isEdit ? "Product updated." : "Product created.");
    router.push("/admin/products");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8 max-w-4xl">

      <Section title="Basic Information">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          <AdminField label="Product Name" required>
            <input className={adminInput} value={data.name} onChange={(e) => handleNameChange(e.target.value)} />
          </AdminField>
          <AdminField label="Slug" required hint="URL identifier — auto-generated from name">
            <input className={adminInput} value={data.slug} onChange={(e) => set("slug", e.target.value)} />
          </AdminField>
          <AdminField label="Tagline">
            <input className={adminInput} value={data.tagline} onChange={(e) => set("tagline", e.target.value)} />
          </AdminField>
          <AdminField label="Category" required>
            <select className={adminSelect} value={data.category_slug} onChange={(e) => set("category_slug", e.target.value)}>
              <option value="">Select category</option>
              {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
          </AdminField>
          <AdminField label="Price (₦)" required>
            <input type="number" className={adminInput} value={data.price} onChange={(e) => set("price", e.target.value)} />
          </AdminField>
          <AdminField label="Compare Price (₦)" hint="Strike-through price for sales">
            <input type="number" className={adminInput} value={data.compare_price} onChange={(e) => set("compare_price", e.target.value)} />
          </AdminField>
          <AdminField label="Badge" hint="Select one or more">
            <BadgePicker value={data.badge} onChange={(v) => set("badge", v)} />
          </AdminField>
          <div className="flex gap-6 items-center pt-6">
            <label className="flex items-center gap-2 text-sm font-medium text-[#14243D] cursor-pointer">
              <input type="checkbox" checked={data.in_stock} onChange={(e) => set("in_stock", e.target.checked)} className="w-4 h-4 rounded" />
              In Stock
            </label>
            <label className="flex items-center gap-2 text-sm font-medium text-[#14243D] cursor-pointer">
              <input type="checkbox" checked={data.published} onChange={(e) => set("published", e.target.checked)} className="w-4 h-4 rounded" />
              Published
            </label>
          </div>
        </div>
        <AdminField label="Description">
          <textarea className={adminTextarea} rows={5} value={data.description} onChange={(e) => set("description", e.target.value)} />
        </AdminField>
      </Section>

      <Section title="Product Images">
        <p className="text-xs text-[#64748B] mb-3">Upload to <code>product-images</code> Supabase Storage bucket (must be public). Or paste URLs directly in the alt text field below.</p>
        <div className="flex flex-wrap gap-3 mb-4">
          {data.images.map((img, i) => (
            <div key={i} className="relative w-24 h-24 rounded-xl overflow-hidden bg-stone-100 border border-stone-200 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover object-top" />
              <button type="button" onClick={() => set("images", data.images.filter((_, j) => j !== i))}
                className="absolute top-1 right-1 w-6 h-6 rounded-full bg-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: "#fff" }}>
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ))}
          <label className="w-24 h-24 rounded-xl border-2 border-dashed border-[#D1E4F5] flex flex-col items-center justify-center cursor-pointer hover:border-[#0878D1] transition-colors gap-1">
            <Upload className="w-5 h-5 text-[#64748B]" />
            <span className="text-xs text-[#64748B]">{uploading ? "Uploading…" : "Add image"}</span>
            <input type="file" accept="image/*" multiple className="sr-only" onChange={handleImageUpload} disabled={uploading} />
          </label>
        </div>
        {/* Manual URL entry */}
        <AdminField label="Or paste image URL">
          <div className="flex gap-2">
            <input className={adminInput + " flex-1"} placeholder="https://..." id="manual-img-url" />
            <button type="button" onClick={() => {
              const inp = document.getElementById("manual-img-url") as HTMLInputElement;
              if (inp?.value) { set("images", [...data.images, { src: inp.value, alt: data.name }]); inp.value = ""; }
            }} className="px-4 h-10 bg-[#EAF4FC] border border-[#D1E4F5] rounded-xl text-sm font-semibold text-[#082C63] hover:bg-[#D1E4F5] transition-colors">
              Add
            </button>
          </div>
        </AdminField>
      </Section>

      <Section title="Features">
        <div className="space-y-2">
          {data.features.map((f, i) => (
            <div key={i} className="flex gap-2">
              <input className={adminInput + " flex-1"} value={f} placeholder={`Feature ${i + 1}`}
                onChange={(e) => { const arr = [...data.features]; arr[i] = e.target.value; set("features", arr); }} />
              <button type="button" onClick={() => set("features", data.features.filter((_, j) => j !== i))}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
        <button type="button" onClick={() => set("features", [...data.features, ""])}
          className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#0878D1]">
          <Plus className="w-4 h-4" /> Add Feature
        </button>
      </Section>

      <Section title="Specifications">
        <div className="space-y-2">
          {data.specs.map((s, i) => (
            <div key={i} className="flex gap-2">
              <input className={adminInput + " flex-1"} placeholder="Label (e.g. Material)" value={s.label}
                onChange={(e) => { const arr = [...data.specs]; arr[i] = { ...arr[i], label: e.target.value }; set("specs", arr); }} />
              <input className={adminInput + " flex-1"} placeholder="Value (e.g. 100% Cotton)" value={s.value}
                onChange={(e) => { const arr = [...data.specs]; arr[i] = { ...arr[i], value: e.target.value }; set("specs", arr); }} />
              <button type="button" onClick={() => set("specs", data.specs.filter((_, j) => j !== i))}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
        <button type="button" onClick={() => set("specs", [...data.specs, { label: "", value: "" }])}
          className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#0878D1]">
          <Plus className="w-4 h-4" /> Add Spec
        </button>
      </Section>

      <Section title="Variants">
        <VariantsEditor
          variants={data.variants}
          onChange={(v) => set("variants", v)}
        />
      </Section>

      <div className="flex gap-3">
        <SaveButton loading={loading} label={isEdit ? "Update Product" : "Create Product"} />
        <button type="button" onClick={() => router.back()}
          className="px-6 h-10 border border-[#D1E4F5] rounded-xl text-sm font-semibold text-[#64748B] hover:bg-[#F7F9FC] transition-colors">
          Cancel
        </button>
      </div>
    </form>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-[#D1E4F5] p-4 sm:p-6">
      <h2 className="font-semibold text-[#082C63] mb-4 sm:mb-5 pb-3 border-b border-[#EAF4FC] text-sm sm:text-base">{title}</h2>
      <div className="space-y-4 sm:space-y-5">{children}</div>
    </div>
  );
}
