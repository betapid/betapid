import { requireAuth } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import Navbar from "@/components/layout/Navbar";
import { formatBDT, formatBDTime } from "@/lib/utils";
import type { OrderWithItems } from "@/types";
import Link from "next/link";

export default async function UserDashboardPage() {
  const { profile } = await requireAuth();
  const supabase = await createClient();

  const { data: orders } = await supabase
    .from("orders")
    .select("*, order_items(*, products(*))")
    .eq("user_id", profile.id)
    .order("created_at", { ascending: false });

  const statusColor: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    paid: "bg-green-100 text-green-800",
    failed: "bg-red-100 text-red-800",
    cancelled: "bg-gray-100 text-gray-800",
  };

  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Dashboard</h1>
        <p className="text-gray-500 mb-8">Welcome back, {profile.name}!</p>

        {/* Profile card */}
        <div className="card mb-8">
          <div className="flex items-center gap-4">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #FF3B30, #FF6258)" }}
            >
              {(profile.name || profile.email || "U").trim().charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-lg font-semibold text-gray-900 truncate">
                {profile.name || "Unnamed user"}
              </p>
              <p className="text-sm text-gray-500 truncate">{profile.email}</p>
              <p className="text-xs text-gray-400 mt-1">
                Member since {formatBDTime(profile.created_at)}
              </p>
            </div>
            <span
              className={`badge ${
                profile.role === "admin"
                  ? "bg-red-100 text-red-800"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {profile.role.toUpperCase()}
            </span>
          </div>
        </div>

        <h2 className="text-xl font-semibold text-gray-800 mb-4">My Orders</h2>

        {!orders || orders.length === 0 ? (
          <div className="text-center py-16 card">
            <p className="text-gray-400 mb-4">You haven&apos;t placed any orders yet.</p>
            <Link href="/hardware" className="btn-primary">
              Browse Hardware
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {(orders as OrderWithItems[]).map((order) => (
              <div key={order.id} className="card">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <p className="font-semibold text-gray-900">Order #{order.id}</p>
                    <p className="text-sm text-gray-500">
                      {formatBDTime(order.created_at)}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className={`badge ${statusColor[order.status] ?? "bg-gray-100 text-gray-800"}`}>
                      {order.status.toUpperCase()}
                    </span>
                    <p className="text-lg font-bold text-brand-600 mt-1">
                      {formatBDT(order.total)}
                    </p>
                  </div>
                </div>

                <div className="text-sm text-gray-600 space-y-1">
                  <p><span className="font-medium">Name:</span> {order.name}</p>
                  <p><span className="font-medium">Phone:</span> {order.phone}</p>
                  <p><span className="font-medium">Address:</span> {order.address}</p>
                </div>

                {order.order_items?.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-xs font-medium text-gray-500 uppercase mb-2">Items</p>
                    <div className="space-y-1">
                      {order.order_items.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span className="text-gray-700">
                            {item.products?.name ?? "Unknown"} × {item.qty}
                          </span>
                          <span className="font-medium text-gray-900">
                            {formatBDT(item.price * item.qty)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
