"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
{
name: "Dashboard",
href: "/admin/dashboard",
},
{
name: "Orders",
href: "/admin/orders",
},
{
name: "Products",
href: "/admin/products",
},
{
name: "Users",
href: "/admin/users",
},
];

export default function AdminSidebar() {
const pathname = usePathname();

return ( <aside className="w-64 min-h-screen bg-white border-r border-gray-200"> <div className="p-6 border-b"> <h2 className="text-xl font-bold text-gray-900">
BetaPID Admin </h2> </div>


  <nav className="p-4 space-y-2">
    {menuItems.map((item) => {
      const active = pathname === item.href;

      return (
        <Link
          key={item.href}
          href={item.href}
          className={`block px-4 py-3 rounded-lg transition ${
            active
              ? "bg-blue-600 text-white"
              : "text-gray-700 hover:bg-gray-100"
          }`}
        >
          {item.name}
        </Link>
      );
    })}
  </nav>
</aside>


);
}
