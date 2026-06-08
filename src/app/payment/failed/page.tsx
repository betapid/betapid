import Link from "next/link";
import Navbar from "@/components/layout/Navbar";

export default function PaymentFailedPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-10 h-10 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-3">
            Payment Failed
          </h1>
          <p className="text-gray-500 mb-8">
            Something went wrong with your payment. Your order has been saved —
            you can try again from your dashboard or go back to your cart.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/cart" className="btn-primary">
              Back to Cart
            </Link>
            <Link href="/dashboard" className="btn-secondary">
              My Orders
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
