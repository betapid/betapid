import { createClient } from "@/lib/supabase/server";
import { formatBDT } from "@/lib/utils";
import OrderStatusUpdater from "@/components/admin/OrderStatusUpdater";

export default async function AdminOrdersPage() {
  const supabase = await createClient();

  const { data: orders } = await supabase
    .from("orders")
    .select("*, profiles(name, email), order_items(qty, price, products(name))")
    .order("created_at", { ascending: false });

  const statusColor: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    paid: "bg-green-100 text-green-800",
    failed: "bg-red-100 text-red-800",
    cancelled: "bg-gray-100 text-gray-800",
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Orders</h1>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                <th className="px-6 py-3 text-left">#</th>
                <th className="px-6 py-3 text-left">Customer</th>
                <th className="px-6 py-3 text-left">Items</th>
                <th className="px-6 py-3 text-left">Total</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-left">Date</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {(orders ?? []).map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium">#{order.id}</td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900">{order.name}</p>
                    <p className="text-gray-400 text-xs">{(order.profiles as {email:string}|null)?.email}</p>
                    <p className="text-gray-400 text-xs">{order.phone}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-0.5">
                      {(order.order_items as {qty:number;price:number;products:{name:string}}[] | null ?? []).map((item, idx) => (
                        <p key={idx} className="text-xs text-gray-600">
                          {item.products?.name} × {item.qty}
                        </p>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-semibold text-brand-600">
                    {formatBDT(order.total)}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`badge ${statusColor[order.status] ?? "bg-gray-100 text-gray-800"}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    {new Date(order.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <OrderStatusUpdater orderId={order.id} currentStatus={order.status} />
                  </td>
                </tr>
              ))}
              {(!orders || orders.length === 0) && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-400">
                    No orders yet.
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
