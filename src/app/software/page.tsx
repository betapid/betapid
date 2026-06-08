"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function BetaPIDHero() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative" style={{ backgroundColor: '#0a0a0a' }}>
      
      

      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden flex items-center text-white pt-16">
        
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 h-[500px] w-[500px] rounded-full blur-[150px]"
               style={{ backgroundColor: 'rgba(255, 59, 48, 0.12)' }} />
          <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full blur-[150px]"
               style={{ backgroundColor: 'rgba(255, 107, 99, 0.08)' }} />
          
          <div className="absolute inset-0 opacity-20"
               style={{
                 backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                 backgroundSize: '60px 60px'
               }} />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 lg:px-10 w-full">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            
            {/* Left Content */}
            <div>
              <div className="mb-6 inline-flex items-center rounded-full border px-4 py-2"
                   style={{ borderColor: 'rgba(255,59,48,0.2)', backgroundColor: 'rgba(255,59,48,0.08)' }}>
                <span className="flex items-center gap-2 text-sm font-medium" style={{ color: '#FF6B63' }}>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                          style={{ backgroundColor: '#FF3B30' }} />
                    <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: '#FF3B30' }} />
                  </span>
                  Smart Automation
                </span>
              </div>

              <h1 className="text-5xl font-bold leading-tight md:text-7xl"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Build & Automate
                <br />
                <span className="inline-block pb-1"
                      style={{
                        background: 'linear-gradient(135deg, #FF3B30, #FF6B63)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                      }}>
                  Everything.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg" style={{ color: '#868E96' }}>
                Intelligent platform for engineers. Build, automate, and deploy — all from one ecosystem.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button className="rounded-lg px-6 py-3 font-semibold text-white transition-all hover:-translate-y-1"
                        style={{ background: 'linear-gradient(135deg, #FF3B30, #E0352B)' }}>
                  Start Building
                </button>
                <button className="rounded-lg border px-6 py-3 font-semibold transition-all hover:-translate-y-1"
                        style={{ borderColor: 'rgba(255,59,48,0.3)', color: '#868E96' }}>
                  Request Demo
                </button>
              </div>
            </div>

            {/* Right UI Preview */}
            <div className="relative">
              <div className="rounded-2xl border p-5 backdrop-blur-xl"
                   style={{ borderColor: 'rgba(255,59,48,0.15)', backgroundColor: 'rgba(255,59,48,0.03)' }}>
                
                <div className="mb-4 flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: '#FF3B30' }} />
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: '#FF6B63' }} />
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: '#868E96' }} />
                </div>

                <div className="mb-3 rounded-xl border p-3" style={{ borderColor: 'rgba(255,59,48,0.15)', backgroundColor: 'rgba(0,0,0,0.4)' }}>
                  <p className="text-xs" style={{ color: '#868E96' }}>Smart Assistant</p>
                  <p className="mt-1 text-sm">Create a SaaS with auth, dashboard, payments — auto-generated.</p>
                </div>

                <div className="space-y-3">
                  {[
                    { label: "Website", pct: 100, color: "#FF3B30" },
                    { label: "App", pct: 92, color: "#FF6B63" },
                    { label: "Flow", pct: 87, color: "#FF6258" },
                  ].map((item) => (
                    <div key={item.label} className="rounded-lg border p-3" style={{ borderColor: 'rgba(255,59,48,0.15)', backgroundColor: 'rgba(0,0,0,0.3)' }}>
                      <div className="flex justify-between text-sm mb-1">
                        <span style={{ color: '#868E96' }}>{item.label}</span>
                        <span style={{ color: item.color }}>{item.pct}%</span>
                      </div>
                      <div className="h-1.5 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
                        <div className="h-1.5 rounded-full" style={{ width: `${item.pct}%`, backgroundColor: item.color }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3">
                  {[
                    { label: "Auto", sub: "Generate", color: "#FF3B30" },
                    { label: "Visual", sub: "Build", color: "#FF6B63" },
                    { label: "Deploy", sub: "Launch", color: "#FF6258" },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-lg border p-3 text-center" style={{ borderColor: 'rgba(255,59,48,0.15)', backgroundColor: 'rgba(0,0,0,0.2)' }}>
                      <h4 className="font-bold" style={{ color: stat.color }}>{stat.label}</h4>
                      <p className="text-xs" style={{ color: '#868E96' }}>{stat.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      
    </div>
  );
}