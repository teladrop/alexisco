"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Download } from "lucide-react";

export function SeedProductsButton() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSeed() {
    if (!confirm("This will copy all sample products from the static data file into your Supabase database so you can manage and delete them via the admin. Continue?")) return;
    setLoading(true);
    try {
      const res = await fetch("/api/admin/seed-products", { method: "POST" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Unknown error");
      if (json.inserted === 0) {
        toast.success(json.message ?? "Sample products are already in the database.");
      } else {
        toast.success(`${json.inserted} sample product${json.inserted !== 1 ? "s" : ""} added to database. You can now delete them.`);
      }
      router.refresh();
    } catch (err) {
      toast.error("Seed failed: " + (err instanceof Error ? err.message : "Unknown error"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleSeed}
      disabled={loading}
      className="flex items-center gap-2 px-4 h-9 sm:h-10 bg-[#EAF4FC] border border-[#D1E4F5] text-[#082C63] rounded-xl text-sm font-semibold hover:bg-[#D1E4F5] transition-colors disabled:opacity-60 whitespace-nowrap"
    >
      <Download className="w-4 h-4" />
      {loading ? "Seeding…" : "Seed Sample Products"}
    </button>
  );
}
