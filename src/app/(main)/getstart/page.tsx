"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

export default function GetStartPage() {
  return (
    <>
      <Navbar />

      {/* Background Components */}
      <div
        className="fixed inset-0 -z-20 opacity-40 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #F0F2F5 1px, transparent 1px), linear-gradient(to bottom, #F0F2F5 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />
      <div
        className="fixed inset-0 -z-10 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.03'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Hero Section */}
      <section
        className="pt-44 pb-24 text-center min-h-screen"
        style={{ background: "linear-gradient(135deg, #F8F9FA, white)" }}
      >
        <div className="max-w-6xl mx-auto px-5">
          <h1
            className="text-5xl md:text-6xl font-bold mb-5 pb-1 inline-block"
            style={{
              background: "linear-gradient(135deg, #212529, #FF3B30)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            What Do You Want to Build?
          </h1>
          <p
            className="text-lg max-w-3xl mx-auto"
            style={{ color: "#495057", lineHeight: 1.7 }}
          >
            Choose how you want to get started. Build a powerful website or
            configure backend automations — everything is pre-engineered for
            speed and scale.
          </p>

          {/* Option Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20">
            {/* Website Building */}
            <div
              className="relative p-14 rounded-2xl text-left transition-all duration-300 hover:-translate-y-2.5 overflow-hidden group"
              style={{
                background: "linear-gradient(135deg, #F8F9FA, white)",
                boxShadow: "0 14px 40px rgba(0, 0, 0, 0.1)",
              }}
            >
              {/* Top gradient line */}
              <div
                className="absolute top-0 left-0 w-full h-1.5 transition-all duration-300 group-hover:h-2"
                style={{ background: "linear-gradient(135deg, #FF3B30, #FF6B63)" }}
              />

              <i
                className="fas fa-laptop-code text-4xl mb-6 transition-all duration-300 group-hover:scale-110"
                style={{ color: "#FF3B30" }}
              />

              <h2 className="text-3xl font-bold mb-4" style={{ color: "#212529" }}>
                Website Building
              </h2>
              <p className="mb-8" style={{ color: "#495057", fontSize: "16px" }}>
                Create a professional, high-performance website with structured
                layouts and modern architecture.
              </p>

              <ul className="space-y-3 mb-10">
                {[
                  "Pre-designed layouts",
                  "Custom components",
                  "API-ready backend",
                  "Scalable hosting",
                ].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2.5 transition-all duration-300 hover:translate-x-1"
                    style={{ color: "#495057" }}
                  >
                    <i className="fas fa-check-circle" style={{ color: "#005BFF" }} />
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href="/website-builder"
                className="inline-flex items-center gap-2.5 px-9 py-4 rounded-md font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{
                  background: "linear-gradient(135deg, #FF3B30, #FF6B63)",
                  boxShadow: "0 10px 30px rgba(255, 59, 48, 0.35)",
                }}
              >
                Get Started
                <i className="fas fa-arrow-right transition-all duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Automation Workspace */}
            <div
              className="relative p-14 rounded-2xl text-left transition-all duration-300 hover:-translate-y-2.5 overflow-hidden group"
              style={{
                background: "linear-gradient(135deg, #F8F9FA, white)",
                boxShadow: "0 14px 40px rgba(0, 0, 0, 0.1)",
              }}
            >
              {/* Top gradient line */}
              <div
                className="absolute top-0 left-0 w-full h-1.5 transition-all duration-300 group-hover:h-2"
                style={{ background: "linear-gradient(135deg, #FF3B30, #FF6B63)" }}
              />

              <i
                className="fas fa-cogs text-4xl mb-6 transition-all duration-300 group-hover:scale-110"
                style={{ color: "#FF3B30" }}
              />

              <h2 className="text-3xl font-bold mb-4" style={{ color: "#212529" }}>
                Automation Workspace
              </h2>
              <p className="mb-8" style={{ color: "#495057", fontSize: "16px" }}>
                Use pre-built backend automations. Configure parameters, execute
                workflows, and track history.
              </p>

              <ul className="space-y-3 mb-10">
                {[
                  "Prebuilt backend logic",
                  "Parameter-based execution",
                  "n8n & API integration",
                  "User-specific history",
                ].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2.5 transition-all duration-300 hover:translate-x-1"
                    style={{ color: "#495057" }}
                  >
                    <i className="fas fa-check-circle" style={{ color: "#005BFF" }} />
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href="/automation-workspace"
                className="inline-flex items-center gap-2.5 px-9 py-4 rounded-md font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{
                  background: "linear-gradient(135deg, #FF3B30, #FF6B63)",
                  boxShadow: "0 10px 30px rgba(255, 59, 48, 0.35)",
                }}
              >
                Get Started
                <i className="fas fa-arrow-right transition-all duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          
        </div>
      </section>
      <Footer />
    </>
  );
}