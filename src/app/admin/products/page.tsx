import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import Image from "next/image";
import { productImageUrl, formatBDT } from "@/lib/utils";
import AdminDeleteProduct from "@/components/admin/AdminDeleteProduct";
import type { Product } from "@/types";

export default async function AdminProductsPage() {
  const supabase = await createClient();
  const { data: products } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Products</h1>
        <Link href="/admin/products/create" className="btn-primary">
          + Add Product
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                <th className="px-6 py-3 text-left">Product</th>
                <th className="px-6 py-3 text-left">Price</th>
                <th className="px-6 py-3 text-left">Featured</th>
                <th className="px-6 py-3 text-left">Best Seller</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {(products as Product[] ?? []).map((product) => (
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
                      <div>
                        <p className="font-medium text-gray-900">{product.name}</p>
                        {product.description && (
                          <p className="text-gray-400 text-xs line-clamp-1 max-w-xs">
                            {product.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-semibold text-brand-600">
                    {formatBDT(product.price)}
                  </td>
                  <td className="px-6 py-4">
                    {product.is_featured ? (
                      <span className="badge bg-brand-100 text-brand-700">Yes</span>
                    ) : (
                      <span className="badge bg-gray-100 text-gray-500">No</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {product.is_best_seller ? (
                      <span className="badge bg-yellow-100 text-yellow-700">Yes</span>
                    ) : (
                      <span className="badge bg-gray-100 text-gray-500">No</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/admin/products/${product.id}/edit`}
                        className="text-sm text-blue-600 hover:underline"
                      >
                        Edit
                      </Link>
                      <AdminDeleteProduct productId={product.id} productImage={product.image} />
                    </div>
                  </td>
                </tr>
              ))}
              {(!products || products.length === 0) && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                    No products yet.{" "}
                    <Link href="/admin/products/create" className="text-brand-600 hover:underline">
                      Add your first product
                    </Link>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
