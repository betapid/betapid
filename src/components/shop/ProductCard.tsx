"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/hooks/useCart";
import { formatBDT, productImageUrl } from "@/lib/utils";
import type { Product } from "@/types";
import toast from "react-hot-toast";

type Props = { product: Product };

export default function ProductCard({ product }: Props) {
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);
  const cart = useCartStore((s) => s.cart);

  function handleAddToCart() {
    addItem(product);
    toast.success(`${product.name} added to cart`);
  }

  function handleBuyNow() {
    // Add to cart if not already there
    if (!cart[product.id]) {
      addItem(product);
      toast.success(`${product.name} added to cart`);
    }
    // Redirect directly to cart
    router.push("/cart");
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition group flex flex-col">
      {/* Image */}
      <div className="relative h-48 bg-gray-100 overflow-hidden">
        <Image
          src={productImageUrl(product.image)}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute top-2 left-2 flex gap-1">
          {product.is_featured && (
            <span className="badge bg-brand-100 text-brand-700">Featured</span>
          )}
          {product.is_best_seller && (
            <span className="badge bg-yellow-100 text-yellow-700">Best Seller</span>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">{product.name}</h3>
        {product.description && (
          <p className="text-sm text-gray-500 line-clamp-2 mb-3 flex-1">
            {product.description}
          </p>
        )}
        <div className="mt-auto pt-3 border-t border-gray-100">
          <span className="text-lg font-bold text-brand-600 block mb-3">
            {formatBDT(product.price)}
          </span>
          <div className="flex flex-col sm:flex-row gap-2">
            <button
              onClick={handleAddToCart}
              className="flex-1 btn-secondary text-sm py-2 px-4"
            >
              Add to Cart
            </button>
            <button
              onClick={handleBuyNow}
              className="flex-1 btn-primary text-sm py-2 px-4"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
