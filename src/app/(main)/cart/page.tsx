"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
//import Navbar from "@/components/layout/Navbar";
import { useCartStore } from "@/hooks/useCart";
import { createClient } from "@/lib/supabase/client";
import { formatBDT, productImageUrl } from "@/lib/utils";

export default function CartPage() {
  const router = useRouter();
  const { cart, increase, decrease, removeItem, totalPrice } = useCartStore();
  const items = Object.values(cart);
  const [checkingAuth, setCheckingAuth] = useState(false);
  const supabase = createClient();

  async function handleProceedToCheckout() {
    setCheckingAuth(true);
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      setCheckingAuth(false);
      router.push("/login?redirectTo=/checkout");
      return;
    }

    setCheckingAuth(false);
    router.push("/checkout");
  }

  return (
    <>
      {/* <Navbar /> */}
      <main className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg mb-6">Your cart is empty.</p>
            <Link href="/hardware" className="btn-primary">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Items */}
            {items.map((item) => (
              <div
                key={item.id}
                className="card flex items-center gap-4"
              >
                <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                  <Image
                    src={productImageUrl(item.image)}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 truncate">{item.name}</p>
                  <p className="text-brand-600 font-bold">{formatBDT(item.price)}</p>
                </div>

                {/* Qty controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => decrease(item.id)}
                    className="w-8 h-8 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-100 transition font-semibold"
                  >
                    −
                  </button>
                  <span className="w-6 text-center font-medium">{item.qty}</span>
                  <button
                    onClick={() => increase(item.id)}
                    className="w-8 h-8 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-100 transition font-semibold"
                  >
                    +
                  </button>
                </div>

                <p className="font-bold text-gray-900 w-24 text-right">
                  {formatBDT(item.price * item.qty)}
                </p>

                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-500 hover:text-red-700 ml-2"
                  aria-label="Remove"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}

            {/* Summary */}
            <div className="card mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-gray-500 text-sm">Total</p>
                <p className="text-3xl font-extrabold text-brand-600">
                  {formatBDT(totalPrice())}
                </p>
              </div>
              <div className="flex gap-3">
                <Link href="/hardware" className="btn-secondary">
                  Continue Shopping
                </Link>
                <button
                  onClick={handleProceedToCheckout}
                  disabled={checkingAuth}
                  className="btn-primary"
                >
                  {checkingAuth ? "Checking…" : "Proceed to Checkout"}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
