export const instant = false;

import { createServiceClient } from "@/src/lib/supabase/server";
import type { ShopCategoryRow } from "@/src/lib/supabase/types";
import { Grid3X3 } from "lucide-react";
import { AdminPageHeader } from "@/src/components/admin/admin-ui";
import { AdminDeleteButton } from "@/src/components/admin/admin-delete-button";
import { ShopCategoryForm } from "@/src/components/admin/shop-category-form";
import { SeedCategoriesButton } from "@/src/components/admin/seed-categories-button";

export default async function ShopCategoriesPage() {
  const sb = createServiceClient();
  const { data } = await (sb.from("shop_categories" as never) as ReturnType<typeof sb.from>)
    .select("*").order("sort_order");
  const cats = (data ?? []) as ShopCategoryRow[];

  return (
    <div className="max-w-4xl">
      <AdminPageHeader title="Shop Categories" count={cats.length} icon={Grid3X3}
        action={<SeedCategoriesButton />}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {/* Existing */}
        <div>
          <h2 className="font-semibold text-[#082C63] mb-4 text-sm sm:text-base">Existing Categories</h2>
          <div className="bg-white rounded-2xl border border-[#D1E4F5] overflow-hidden">
            {cats.length === 0 ? (
              <p className="text-sm text-[#64748B] px-4 py-8 text-center">No categories yet.</p>
            ) : (
              <ul className="divide-y divide-[#EAF4FC]">
                {cats.map((c) => (
                  <li key={c.id} className="flex items-center justify-between gap-3 px-4 py-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#14243D] truncate">{c.name}</p>
                      <p className="text-xs text-[#64748B] line-clamp-1">{c.description}</p>
                      <p className="text-xs text-[#64748B] font-mono">{c.slug}</p>
                    </div>
                    <AdminDeleteButton id={c.id} table="shop_categories" label="Delete" />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Add new */}
        <div>
          <h2 className="font-semibold text-[#082C63] mb-4 text-sm sm:text-base">Add New Category</h2>
          <ShopCategoryForm />
        </div>
      </div>
    </div>
  );
}
