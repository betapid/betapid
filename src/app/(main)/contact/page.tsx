"use client";

import { createClient } from "@/lib/supabase/client";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const supabase = createClient();

    try {
      const { error } = await supabase.from("contacts").insert([
        { name, email, message },
      ]);

      if (error) {
        toast.error(error.message);
        return;
      }

      toast.success("Message sent successfully!");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      toast.error("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Background Components */}
      <div className="fixed inset-0 -z-20 opacity-40 pointer-events-none"
           style={{
             backgroundImage: 'linear-gradient(to right, #F0F2F5 1px, transparent 1px), linear-gradient(to bottom, #F0F2F5 1px, transparent 1px)',
             backgroundSize: '50px 50px'
           }} />
      <div className="fixed inset-0 -z-10 pointer-events-none opacity-[0.03]"
           style={{
             backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.03'/%3E%3C/svg%3E")`
           }} />

      {/* pt-32 adds gap between Navbar and content */}
      <main className="max-w-2xl mx-auto px-5 pt-32 pb-16">
        <h1 className="text-4xl font-bold mb-4 pb-1 inline-block"
            style={{
              background: 'linear-gradient(135deg, #212529 0%, #FF3B30 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
          Contact Us
        </h1>
        <p className="mb-8" style={{ color: '#495057' }}>
          Have a question or partnership inquiry? Reach out below.
        </p>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl p-8 space-y-5"
              style={{
                border: '1px solid #E9ECEF',
                boxShadow: '0 12px 36px rgba(0, 0, 0, 0.08)'
              }}>
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: '#212529' }}>Name</label>
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full p-3.5 rounded-md border focus:outline-none focus:ring-2 transition-all duration-300"
              style={{
                borderColor: '#E9ECEF',
                backgroundColor: '#F8F9FA',
                color: '#212529'
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#FF3B30';
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255, 59, 48, 0.1)';
                e.currentTarget.style.backgroundColor = 'white';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = '#E9ECEF';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.backgroundColor = '#F8F9FA';
              }}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: '#212529' }}>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full p-3.5 rounded-md border focus:outline-none focus:ring-2 transition-all duration-300"
              style={{
                borderColor: '#E9ECEF',
                backgroundColor: '#F8F9FA',
                color: '#212529'
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#FF3B30';
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255, 59, 48, 0.1)';
                e.currentTarget.style.backgroundColor = 'white';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = '#E9ECEF';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.backgroundColor = '#F8F9FA';
              }}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: '#212529' }}>Message</label>
            <textarea
              placeholder="Your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              className="w-full p-3.5 rounded-md border focus:outline-none focus:ring-2 transition-all duration-300 resize-none h-32"
              style={{
                borderColor: '#E9ECEF',
                backgroundColor: '#F8F9FA',
                color: '#212529'
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#FF3B30';
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255, 59, 48, 0.1)';
                e.currentTarget.style.backgroundColor = 'white';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = '#E9ECEF';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.backgroundColor = '#F8F9FA';
              }}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full px-8 py-4 rounded-md font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, #FF3B30, #E0352B)',
              boxShadow: '0 8px 24px rgba(255, 59, 48, 0.3)'
            }}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>

        <div className="mt-8 text-sm space-y-2" style={{ color: '#868E96' }}>
          <p className="flex items-center gap-2">
            <i className="fas fa-envelope" style={{ color: '#FF3B30' }}></i>
            contact@betapid.com
          </p>
          <p className="flex items-center gap-2">
            <i className="fas fa-globe" style={{ color: '#FF3B30' }}></i>
            betapid.com
          </p>
          <p className="flex items-center gap-2">
            <i className="fas fa-map-marker-alt" style={{ color: '#FF3B30' }}></i>
            Bangladesh
          </p>
        </div>
      </main>
    </>
  );
}