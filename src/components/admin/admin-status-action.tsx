"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function AdminStatusAction({
  id,
  table,
  current,
  options,
}: {
  id: string;
  table: string;
  current: string;
  options: string[];
}) {
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState(current);
  const router = useRouter();

  async function update(status: string) {
    if (status === value) return;
    setLoading(true);
    const prev = value;
    setValue(status); // optimistic update
    try {
      const res = await fetch("/api/admin/update-status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ table, id, status }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Update failed");
      toast.success("Status updated.");
      router.refresh();
    } catch (err) {
      setValue(prev); // revert on failure
      toast.error(err instanceof Error ? err.message : "Update failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <select
      value={value}
      disabled={loading}
      onChange={(e) => update(e.target.value)}
      className="h-8 px-2 text-xs rounded-lg border border-[#D1E4F5] text-[#14243D] focus:outline-none focus:ring-2 focus:ring-[#0878D1] bg-white disabled:opacity-60 cursor-pointer"
    >
      {options.map((o) => (
        <option key={o} value={o}>
          {o.charAt(0).toUpperCase() + o.slice(1)}
        </option>
      ))}
    </select>
  );
}
