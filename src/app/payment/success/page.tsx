"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/hooks/useCart";

export default function PaymentSuccessPage() {
  const router = useRouter();
  const clearCart = useCartStore((s) => s.clearCart);
  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    // Clear the cart and its persisted storage on successful payment
    clearCart();
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem("betapid-cart");
      } catch {}
    }

    const countdownTimer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownTimer);
          router.push("/hardware");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(countdownTimer);
  }, [router, clearCart]);

  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-10 h-10 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 className="text-3xl font-extrabold text-gray-900 mb-3">
          Payment Successful!
        </h1>

        <p className="text-gray-500 mb-3">
          Your order has been placed and payment confirmed. We&apos;ll process
          your order shortly.
        </p>

        <p className="text-sm text-gray-400 mb-8">
          Redirecting to homepage in{" "}
          <span className="font-semibold">{countdown}</span> seconds...
        </p>

        <div className="flex flex-wrap gap-3 justify-center">
          <Link href="/dashboard" className="btn-primary">
            View My Orders
          </Link>

          <Link href="/hardware" className="btn-secondary">
            Continue Shopping
          </Link>

          <Link
            href="/hardware"
            className="px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-50 transition"
          >
            Go to Homepage
          </Link>
        </div>
      </div>
    </main>
  );
}