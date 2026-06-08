import { createClient } from "@/lib/supabase/server";
import ProductFlagsClient from "@/components/admin/ProductFlagsClient";
import type { Product } from "@/types";

export default async function ProductFlagsPage() {
  const supabase = await createClient();

  const { data: products } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Product Flags</h1>
        <p className="text-gray-500 text-sm mt-1">
          Toggle Featured and Best Seller flags for each product.
        </p>
      </div>

      <ProductFlagsClient products={(products as Product[]) ?? []} />
    </div>
  );
}
