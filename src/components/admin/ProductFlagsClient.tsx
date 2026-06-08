"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import { productImageUrl } from "@/lib/utils";
import toast from "react-hot-toast";
import type { Product } from "@/types";

type Props = { products: Product[] };

export default function ProductFlagsClient({ products }: Props) {
  const supabase = createClient();
  const router = useRouter();
  const [saving, setSaving] = useState<number | null>(null);

  async function handleToggle(
    product: Product,
    flag: "is_featured" | "is_best_seller"
  ) {
    setSaving(product.id);

    const { error } = await supabase
      .from("products")
      .update({ [flag]: !product[flag] })
      .eq("id", product.id);

    if (error) {
      toast.error("Failed to update flag.");
    } else {
      toast.success("Flag updated.");
      router.refresh();
    }

    setSaving(null);
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
            <tr>
              <th className="px-6 py-3 text-left">Product</th>
              <th className="px-6 py-3 text-center">Featured</th>
              <th className="px-6 py-3 text-center">Best Seller</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded overflow-hidden bg-gray-100 flex-shrink-0">
                      <Image
                        src={productImageUrl(product.image)}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="40px"
                      />
                    </div>
                    <span className="font-medium text-gray-900">
                      {product.name}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <Toggle
                    enabled={product.is_featured}
                    loading={saving === product.id}
                    onChange={() => handleToggle(product, "is_featured")}
                  />
                </td>
                <td className="px-6 py-4 text-center">
                  <Toggle
                    enabled={product.is_best_seller}
                    loading={saving === product.id}
                    onChange={() => handleToggle(product, "is_best_seller")}
                  />
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={3} className="px-6 py-12 text-center text-gray-400">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Toggle({
  enabled,
  loading,
  onChange,
}: {
  enabled: boolean;
  loading: boolean;
  onChange: () => void;
}) {
  return (
    <button
      onClick={onChange}
      disabled={loading}
      aria-pressed={enabled}
      className={`
        relative inline-flex h-6 w-11 items-center rounded-full transition-colors
        focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-1
        disabled:opacity-50
        ${enabled ? "bg-brand-600" : "bg-gray-200"}
      `}
    >
      <span
        className={`
          inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform
          ${enabled ? "translate-x-6" : "translate-x-1"}
        `}
      />
    </button>
  );
}
