"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";

function getInitials(name: string) {
  return name
    .trim()
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

const categories = [
  { label: "All Products", href: "#", active: true },
  { label: "PID Controllers", href: "#" },
  { label: "Industrial Sensors", href: "#" },
  { label: "IoT Modules", href: "#" },
  { label: "Automation Hardware", href: "#" },
  { label: "Robotics Components", href: "#" },
  { label: "Development Kits", href: "#" },
  { label: "Software Tools", href: "#" },
];

export default function HardwareNavbar() {
  const router = useRouter();
  const cart = useCartStore((s) => s.cart);
  const { profile, loading, signOut, isLoggedIn } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const totalItemsCount = useMemo(
    () => Object.values(cart).reduce((sum, i) => sum + i.qty, 0),
    [cart]
  );

  const initials = useMemo(() => {
    if (!profile) return "";
    if (profile.name) return getInitials(profile.name);
    if (profile.email) return getInitials(profile.email);
    return "U";
  }, [profile]);

  const handleLogout = async () => {
    await signOut();
    setDropdownOpen(false);
    router.push("/");
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className="sticky top-0 z-50"
      style={{
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(10px)",
      }}
    >
      {/* Top Bar */}
      <div className="border-b" style={{ borderColor: "#E9ECEF" }}>
        <div className="max-w-7xl mx-auto px-5 py-5">
          <div className="flex items-center justify-between gap-8">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 text-2xl font-bold shrink-0"
              style={{ color: "#212529" }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center relative overflow-hidden shrink-0"
                style={{
                  background: "linear-gradient(135deg, #FF3B30, #E0352B)",
                }}
              >
                <span
                  className="text-white font-bold text-xl"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  β
                </span>
              </div>
              <span>
                Beta<span style={{ color: "#FF3B30" }}>PID</span>
              </span>
            </Link>

            {/* Search Bar */}
            <form className="flex-grow max-w-xl hidden md:flex">
              <div className="flex w-full gap-2">
                <input
                  type="search"
                  placeholder="Search PID controllers, sensors, automation..."
                  className="flex-grow px-4 py-3 rounded-md text-base transition-all duration-300 focus:outline-none search-input"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-md font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                  style={{
                    background: "linear-gradient(135deg, #FF3B30, #E0352B)",
                    boxShadow: "0 8px 20px rgba(255, 59, 48, 0.3)",
                  }}
                >
                  Search
                </button>
              </div>
            </form>

            {/* Actions */}
            <div className="flex items-center gap-4 shrink-0">
              {/* User Menu / Account */}
              {isLoggedIn && !loading ? (
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2 px-3 py-2 rounded-md font-medium transition-all duration-300 hover:text-[#FF3B30]"
                    style={{ color: "#495057" }}
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                      style={{
                        background: "linear-gradient(135deg, #FF3B30, #E0352B)",
                        color: "white",
                      }}
                    >
                      {initials}
                    </div>
                    <span className="hidden sm:inline">
                      {profile?.name || profile?.email?.split("@")[0] || "User"}
                    </span>
                    <i
                      className={`fas fa-chevron-down text-xs transition-transform ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                    ></i>
                  </button>

                  {dropdownOpen && (
                    <div
                      className="absolute right-0 mt-2 w-48 rounded-lg border shadow-lg py-1"
                      style={{ backgroundColor: "white", borderColor: "#E9ECEF" }}
                    >
                      <Link
                        href="/dashboard"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2 text-sm hover:bg-gray-100"
                        style={{ color: "#495057" }}
                      >
                        <i className="fas fa-user mr-2"></i> Profile
                      </Link>
                      <Link
                        href="/dashboard"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2 text-sm hover:bg-gray-100"
                        style={{ color: "#495057" }}
                      >
                        <i className="fas fa-shopping-bag mr-2"></i> My Orders
                      </Link>
                      <Link
                        href="/contact"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2 text-sm hover:bg-gray-100"
                        style={{ color: "#495057" }}
                      >
                        <i className="fas fa-comments mr-2"></i> Chat With Us
                      </Link>
                      <div
                        className="border-t my-1"
                        style={{ borderColor: "#E9ECEF" }}
                      ></div>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                        style={{ color: "#dc2626" }}
                      >
                        <i className="fas fa-sign-out-alt mr-2"></i> Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/login"
                  className="flex items-center gap-2 px-3 py-2 rounded-md font-medium transition-all duration-300 hover:text-[#FF3B30]"
                  style={{ color: "#495057" }}
                >
                  <i className="fas fa-user"></i>
                  <span className="hidden sm:inline">Account</span>
                </Link>
              )}

              {/* Cart */}
              <Link
                href="/cart"
                className="flex items-center gap-2 px-3 py-2 rounded-md font-medium transition-all duration-300 hover:text-[#FF3B30]"
                style={{ color: "#495057" }}
              >
                <i className="fas fa-shopping-cart"></i>
                {totalItemsCount > 0 && (
                  <span
                    className="px-2 py-0.5 rounded-full text-xs font-semibold text-white"
                    style={{ backgroundColor: "#FF3B30" }}
                  >
                    {totalItemsCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Category Nav */}
      <div
        className="border-b"
        style={{
          borderColor: "#E9ECEF",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.03)",
        }}
      >
        <div className="max-w-7xl mx-auto px-5">
          <div
            className="flex gap-6 overflow-x-auto py-0"
            style={{ scrollbarWidth: "none" }}
          >
            {categories.map((cat, idx) => (
              <Link
                key={idx}
                href={cat.href}
                className="relative whitespace-nowrap py-4 text-sm font-medium transition-all duration-300 hover:text-[#FF3B30]"
                style={{
                  color: cat.active ? "#FF3B30" : "#495057",
                  fontWeight: cat.active ? 600 : 500,
                }}
              >
                {cat.label}
                {cat.active && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-0.5 rounded-t-sm"
                    style={{
                      background: "linear-gradient(90deg, #FF3B30, #FF6258)",
                    }}
                  ></span>
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
