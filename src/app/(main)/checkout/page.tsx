
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
//import Navbar from "@/components/layout/Navbar";
import { useCartStore } from "@/hooks/useCart";
import { formatBDT, productImageUrl } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import toast from "react-hot-toast";
import Image from "next/image";
import Link from "next/link";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, totalPrice } = useCartStore();

  const items = Object.values(cart);
  const supabase = createClient();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(true);
  const [acceptPrivacy, setAcceptPrivacy] = useState(true);
  const [showAgreementError, setShowAgreementError] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (items.length === 0) {
      toast.error("Your cart is empty.");
      return;
    }

    if (!acceptTerms || !acceptPrivacy) {
      setShowAgreementError(true);
      toast.error(
        "You must accept the Terms and Conditions and Privacy Policy to continue."
      );
      return;
    }

    setShowAgreementError(false);
    setLoading(true);

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login?redirectTo=/checkout");
        return;
      }

      const total = totalPrice();

      console.log("Creating order...");

      const { data: order, error: orderError } = await supabase
        .from("orders")
        .insert({
          user_id: user.id,
          name: form.name,
          phone: form.phone,
          address: form.address,
          total,
          status: "pending",
        })
        .select()
        .single();

      if (orderError || !order) {
        console.error("ORDER ERROR:", orderError);

        toast.error(
          orderError?.message || "Failed to place order."
        );

        setLoading(false);
        return;
      }

      console.log("ORDER CREATED:", order);

      const orderItems = items.map((item) => ({
        order_id: order.id,
        product_id: item.id,
        price: item.price,
        qty: item.qty,
      }));

      const { error: itemsError } = await supabase
        .from("order_items")
        .insert(orderItems);

      if (itemsError) {
        console.error("ORDER ITEMS ERROR:", itemsError);

        toast.error("Failed to save order items.");

        setLoading(false);
        return;
      }

      console.log("ORDER ITEMS SAVED");

      const res = await fetch("/api/checkout/pay", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderId: order.id,
        }),
      });

      const result = await res.json();

      console.log("SSL RESPONSE:", result);

      if (result.gatewayUrl) {
        window.location.href = result.gatewayUrl;
        return;
      }

      toast.error(result.error || "Payment initialization failed.");
      setLoading(false);
    } catch (error) {
      console.error("CHECKOUT ERROR:", error);

      toast.error("Something went wrong.");

      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <>
       

        <main className="max-w-4xl mx-auto px-4 py-20 text-center">
          <p className="text-gray-400 text-lg mb-6">
            Your cart is empty.
          </p>

          <Link href="/hardware" className="btn-primary">
            Browse Products
          </Link>
        </main>
      </>
    );
  }

  return (
    <>
      

      <main className="max-w-5xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            <div className="card">
              <h2 className="text-lg font-semibold text-gray-800 mb-5">
                Delivery Information
              </h2>

              <form
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    className="input"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    className="input"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    placeholder="01XXXXXXXXX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Delivery Address
                  </label>

                  <textarea
                    name="address"
                    className="input resize-none h-24"
                    value={form.address}
                    onChange={handleChange}
                    required
                    placeholder="Full delivery address"
                  />
                </div>

                {/* Agreement checkboxes */}
                <div className="space-y-2 pt-2 border-t border-gray-100">
                  <label className="flex items-start gap-2 text-sm text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={acceptTerms}
                      onChange={(e) => {
                        setAcceptTerms(e.target.checked);
                        if (e.target.checked && acceptPrivacy) {
                          setShowAgreementError(false);
                        }
                      }}
                      className="mt-0.5 h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
                    />
                    <span>
                      I agree to the{" "}
                      <Link
                        href="/terms-and-conditions"
                        target="_blank"
                        className="text-brand-600 underline hover:text-brand-700"
                      >
                        Terms and Conditions
                      </Link>
                    </span>
                  </label>

                  <label className="flex items-start gap-2 text-sm text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={acceptPrivacy}
                      onChange={(e) => {
                        setAcceptPrivacy(e.target.checked);
                        if (e.target.checked && acceptTerms) {
                          setShowAgreementError(false);
                        }
                      }}
                      className="mt-0.5 h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
                    />
                    <span>
                      I agree to the{" "}
                      <Link
                        href="/privacy-policy"
                        target="_blank"
                        className="text-brand-600 underline hover:text-brand-700"
                      >
                        Privacy Policy
                      </Link>
                    </span>
                  </label>

                  {showAgreementError && (
                    <p className="text-sm text-red-600 mt-1">
                      You must accept both the Terms and Conditions and the
                      Privacy Policy to continue with checkout.
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full text-base py-3"
                >
                  {loading
                    ? "Processing..."
                    : `Pay ${formatBDT(totalPrice())} via SSLCommerz`}
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="card">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Order Summary
              </h2>

              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3"
                  >
                    <div className="relative w-12 h-12 rounded bg-gray-100 overflow-hidden flex-shrink-0">
                      <Image
                        src={productImageUrl(item.image)}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {item.name}
                      </p>

                      <p className="text-xs text-gray-500">
                        x{item.qty}
                      </p>
                    </div>

                    <p className="text-sm font-semibold text-gray-900">
                      {formatBDT(item.price * item.qty)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between">
                <span className="font-semibold text-gray-700">
                  Total
                </span>

                <span className="font-extrabold text-brand-600 text-lg">
                  {formatBDT(totalPrice())}
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

