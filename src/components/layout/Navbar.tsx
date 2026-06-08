"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef, useMemo } from "react";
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

export default function Navbar({ darkMode = false }: { darkMode?: boolean }) {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const userDropdownRef = useRef<HTMLDivElement>(null);
  const { cart } = useCartStore();
  const { profile, loading, signOut, isLoggedIn, isAdmin } = useAuth();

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
    setIsUserDropdownOpen(false);
    router.push("/");
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        userDropdownRef.current &&
        !userDropdownRef.current.contains(e.target as Node)
      ) {
        setIsUserDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = darkMode
    ? [
        { href: "/", label: "Products" },
        {  href: "#", label: "Resources" },
        { href: "/", label: "Company" },
      ]
    : [
        { href: "/", label: "Home" },
        { href: "/hardware", label: "Hardware" },
        { href: "/software", label: "Software" },
        { href: "/automation", label: "Automation" },
        { href: "/contact", label: "Contact" },
      ];

  const resourcesDropdownItems = [
    { label: "Changelog", href: "https://example.com/changelog" },
    { label: "Docs", href: "https://example.com/docs" },
    { label: "Help", href: "https://example.com/help" },
    { label: "Forum", href: "https://example.com/forum" },
    { label: "Blog", href: "https://example.com/blog" },
    { label: "Community", href: "https://example.com/community" },
    { label: "Workshops", href: "https://example.com/workshops" },
    { label: "Careers", href: "https://example.com/careers" },
  ];

  if (darkMode) {
    return (
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "py-2" : "py-4"
        }`}
        style={{
          backgroundColor: isScrolled
            ? "rgba(10,10,10,0.95)"
            : "rgba(10,10,10,0.8)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid rgba(255,59,48,0.1)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-bold"
            style={{ color: "white" }}
          >
            <div
              className="w-8 h-8 rounded-md flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #FF3B30, #E0352B)",
              }}
            >
              <span className="text-white font-bold text-sm">β</span>
            </div>
            <span>
              Beta<span style={{ color: "#FF3B30" }}>PID</span>
            </span>
          </Link>

          {/* Mobile Toggle */}
          <button
            className="md:hidden bg-none border-none text-2xl text-white hover:text-[#FF3B30] transition-colors duration-300 cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <i className={`fas ${isMobileMenuOpen ? "fa-times" : "fa-bars"}`}></i>
          </button>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((item, index) => {
              if (item.label === "Resources") {
                return (
                  <div
                    key={index}
                    className="relative"
                    onMouseEnter={() => setIsResourcesOpen(true)}
                    onMouseLeave={() => setIsResourcesOpen(false)}
                  >
                    <button
                      className="text-sm font-medium transition-colors hover:text-[#FF3B30] flex items-center gap-1"
                      style={{ color: "#868E96" }}
                    >
                      {item.label}
                      <i
                        className={`fas fa-chevron-down text-xs transition-transform ${
                          isResourcesOpen ? "rotate-180" : ""
                        }`}
                      ></i>
                    </button>
                    {isResourcesOpen && (
                      <div
                        className="absolute top-full left-0 mt-2 w-64 rounded-lg border shadow-lg py-2"
                        style={{
                          backgroundColor: "rgba(20,20,20,0.98)",
                          borderColor: "rgba(255,59,48,0.1)",
                        }}
                      >
                        <div className="grid grid-cols-2 gap-1 px-2">
                          {resourcesDropdownItems.map((dropdownItem, idx) => (
                            <a
                              key={idx}
                              href={dropdownItem.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block px-3 py-2 text-sm rounded-md transition-all"
                              style={{ color: "#868E96" }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor =
                                  "rgba(255,59,48,0.1)";
                                e.currentTarget.style.color = "#FF3B30";
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor =
                                  "transparent";
                                e.currentTarget.style.color = "#868E96";
                              }}
                            >
                              {dropdownItem.label}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={index}
                  href={item.href}
                  className="text-sm font-medium transition-colors hover:text-[#FF3B30]"
                  style={{ color: "#868E96" }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* User Menu / Cart */}
            <div className="flex items-center gap-4">
              {isLoggedIn && !loading ? (
                <div className="relative" ref={userDropdownRef}>
                  <button
                    onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                    className="flex items-center gap-2 text-sm font-medium transition-colors hover:text-[#FF3B30]"
                    style={{ color: "#868E96" }}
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
                        isUserDropdownOpen ? "rotate-180" : ""
                      }`}
                    ></i>
                  </button>

                  {isUserDropdownOpen && (
                    <div
                      className="absolute right-0 mt-2 w-48 rounded-lg border shadow-lg py-1"
                      style={{
                        backgroundColor: "rgba(20,20,20,0.98)",
                        borderColor: "rgba(255,59,48,0.1)",
                      }}
                    >
                      <Link
                        href="/dashboard"
                        onClick={() => setIsUserDropdownOpen(false)}
                        className="block px-4 py-2 text-sm hover:bg-[rgba(255,59,48,0.1)]"
                        style={{ color: "#868E96" }}
                      >
                        <i className="fas fa-user mr-2"></i> Profile
                      </Link>
                      {isAdmin && (
                        <Link
                          href="/admin/dashboard"
                          onClick={() => setIsUserDropdownOpen(false)}
                          className="block px-4 py-2 text-sm hover:bg-[rgba(255,59,48,0.1)]"
                          style={{ color: "#FF6258" }}
                        >
                          <i className="fas fa-shield-alt mr-2"></i> Admin Panel
                        </Link>
                      )}
                      <Link
                        href="/dashboard"
                        onClick={() => setIsUserDropdownOpen(false)}
                        className="block px-4 py-2 text-sm hover:bg-[rgba(255,59,48,0.1)]"
                        style={{ color: "#868E96" }}
                      >
                        <i className="fas fa-shopping-bag mr-2"></i> My Orders
                      </Link>
                      <Link
                        href="/contact"
                        onClick={() => setIsUserDropdownOpen(false)}
                        className="block px-4 py-2 text-sm hover:bg-[rgba(255,59,48,0.1)]"
                        style={{ color: "#868E96" }}
                      >
                        <i className="fas fa-comments mr-2"></i> Chat With Us
                      </Link>
                      <div
                        className="border-t my-1"
                        style={{ borderColor: "rgba(255,59,48,0.1)" }}
                      ></div>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm hover:bg-[rgba(255,59,48,0.1)]"
                        style={{ color: "#ff6b6b" }}
                      >
                        <i className="fas fa-sign-out-alt mr-2"></i> Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/login"
                  className="flex items-center gap-2 text-sm font-medium transition-colors hover:text-[#FF3B30]"
                  style={{ color: "#868E96" }}
                >
                  <i className="fas fa-user mr-1"></i> Account
                </Link>
              )}

              {/* Cart */}
              <Link
                href="/cart"
                className="flex items-center gap-2 text-sm font-medium transition-colors hover:text-[#FF3B30]"
                style={{ color: "#868E96" }}
              >
                <i className="fas fa-shopping-cart mr-1"></i>
                {totalItemsCount > 0 && (
                  <span
                    className="ml-1 px-1.5 py-0.5 rounded-full text-xs font-semibold text-white"
                    style={{ backgroundColor: "#FF3B30" }}
                  >
                    {totalItemsCount}
                  </span>
                )}
              </Link>
            </div>

            <Link
              href="/getstart"
              className="px-4 py-2 rounded-md text-sm font-semibold text-white"
              style={{
                background: "linear-gradient(135deg, #FF3B30, #E0352B)",
              }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>
    );
  }

  // Original white Navbar
  return (
    <header
      className={`fixed top-0 w-full z-50 backdrop-blur-md border-b border-gray-200 transition-all duration-300 ${
        isScrolled ? "py-3.5 shadow-sm" : "py-5"
      }`}
      style={{ backgroundColor: "rgba(255, 255, 255, 0.95)" }}
    >
      <div className="max-w-6xl mx-auto px-5 flex justify-between items-center">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 text-2xl font-bold text-gray-900 hover:-translate-y-0.5 transition-transform duration-300"
        >
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center relative overflow-hidden shrink-0"
            style={{
              background: "linear-gradient(135deg, #FF3B30, #FF6258)",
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
            Beta<span className="text-[#FF3B30]">PID</span> Tech
          </span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="md:hidden bg-none border-none text-2xl text-gray-900 hover:text-[#FF3B30] transition-colors duration-300 cursor-pointer"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <i className={`fas ${isMobileMenuOpen ? "fa-times" : "fa-bars"}`}></i>
        </button>

        {/* Navigation */}
        <nav>
          <ul
            className={`flex md:flex-row flex-col md:static fixed md:w-auto w-full md:bg-transparent bg-white md:p-0 p-8 md:shadow-none shadow-lg md:opacity-100 md:translate-y-0 transition-all duration-300 list-none md:gap-8 gap-0 ${
              isMobileMenuOpen
                ? "top-20 left-0 opacity-100 translate-y-0 rounded-b-xl"
                : "top-20 left-0 opacity-0 -translate-y-full md:translate-y-0 md:opacity-100 pointer-events-none md:pointer-events-auto"
            }`}
          >
            {navLinks.map((link, idx) => (
              <li key={idx}>
                <Link
                  href={link.href}
                  className="relative text-gray-600 font-medium transition-colors duration-300 hover:text-[#FF3B30] py-2 block md:inline-block group"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF3B30] transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/getstart"
                className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-md font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                style={{
                  background: "linear-gradient(135deg, #FF3B30, #FF6258)",
                }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Get Started
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
