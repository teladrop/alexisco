"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Download } from "lucide-react";

export function SeedCategoriesButton() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSeed() {
    if (!confirm("Seed the 5 default shop categories (Wooden Hangers, Neck Pillows, Raffia Baskets, Bedsheets, Travelling Bags) into Supabase?")) return;
    setLoading(true);
    try {
      const res = await fetch("/api/admin/seed-categories", { method: "POST" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Seed failed");
      toast.success(json.inserted === 0 ? (json.message ?? "Already up to date.") : `${json.inserted} categor${json.inserted === 1 ? "y" : "ies"} added.`);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Seed failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleSeed}
      disabled={loading}
      className="flex items-center gap-2 px-4 h-9 bg-[#EAF4FC] border border-[#D1E4F5] text-[#082C63] rounded-xl text-sm font-semibold hover:bg-[#D1E4F5] transition-colors disabled:opacity-60 whitespace-nowrap"
    >
      <Download className="w-4 h-4" />
      {loading ? "Seeding…" : "Seed Default Categories"}
    </button>
  );
}
