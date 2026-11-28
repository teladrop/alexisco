export const instant = false;

import { createServiceClient } from "@/src/lib/supabase/server";
import type { ShopCategoryRow } from "@/src/lib/supabase/types";
import { ProductForm } from "@/src/components/admin/product-form";
import { AdminPageHeader } from "@/src/components/admin/admin-ui";
import { Package } from "lucide-react";

export default async function NewProductPage() {
  const sb = createServiceClient();
  const { data } = await (sb.from("shop_categories" as never) as ReturnType<typeof sb.from>)
    .select("slug, name").order("sort_order");
  const cats = (data ?? []) as Pick<ShopCategoryRow, "slug" | "name">[];
  return (
    <div>
      <AdminPageHeader title="Add New Product" icon={Package} />
      <ProductForm categories={cats} />
    </div>
  );
}

