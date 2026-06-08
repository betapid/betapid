import { createClient } from "@/lib/supabase/server";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const [
    { count: productCount },
    { count: orderCount },
    { data: recentOrders },
    { data: revenueData },
  ] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("orders").select("*", { count: "exact", head: true }),
    supabase
      .from("orders")
      .select("*, profiles(name, email)")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase.from("orders").select("total").eq("status", "paid"),
  ]);

  const totalRevenue = (revenueData ?? []).reduce((sum, o) => sum + Number(o.total), 0);

  const stats = [
    { label: "Total Products", value: productCount ?? 0, color: "bg-blue-50 text-blue-700" },
    { label: "Total Orders", value: orderCount ?? 0, color: "bg-purple-50 text-purple-700" },
    {
      label: "Revenue (Paid)",
      value: `৳${totalRevenue.toLocaleString()}`,
      color: "bg-brand-50 text-brand-700",
    },
  ];

  const statusColor: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    paid: "bg-green-100 text-green-800",
    failed: "bg-red-100 text-red-800",
    cancelled: "bg-gray-100 text-gray-800",
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className={`rounded-xl p-5 ${stat.color}`}>
            <p className="text-sm font-medium opacity-80">{stat.label}</p>
            <p className="text-3xl font-extrabold mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="font-semibold text-gray-800">Recent Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                <th className="px-6 py-3 text-left">#</th>
                <th className="px-6 py-3 text-left">Customer</th>
                <th className="px-6 py-3 text-left">Total</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-left">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {(recentOrders ?? []).map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-3 font-medium">#{order.id}</td>
                  <td className="px-6 py-3">
                    <p className="font-medium text-gray-900">{order.name}</p>
                    <p className="text-gray-400 text-xs">{(order.profiles as { email: string } | null)?.email}</p>
                  </td>
                  <td className="px-6 py-3 font-semibold">৳{Number(order.total).toLocaleString()}</td>
                  <td className="px-6 py-3">
                    <span className={`badge ${statusColor[order.status] ?? "bg-gray-100 text-gray-800"}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-gray-500">
                    {new Date(order.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
