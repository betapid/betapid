import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

export default function AutomationPage() {
  return (
    <>
      <Navbar />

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

      <main>
        {/* Hero Section */}
        <section className="pt-44 pb-24" style={{ background: 'linear-gradient(135deg, #F8F9FA, white)' }}>
          <div className="max-w-6xl mx-auto px-5">
            <h1 className="text-5xl md:text-6xl font-bold mb-5 pb-1 inline-block"
                style={{
                  background: 'linear-gradient(135deg, #212529, #FF3B30)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
              Automation Workspace
            </h1>
            <p className="text-lg max-w-2xl" style={{ color: '#495057', lineHeight: 1.7 }}>
              Pre-built backend automations, beautifully exposed on the frontend.
              Configure once, run forever, and revisit your automation history anytime.
            </p>

            {/* Flow Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mt-20">
              {[
                { icon: 'fa-cogs', title: 'Prebuilt Automation', desc: 'Backend logic ready in advance' },
                { icon: 'fa-layer-group', title: 'Visual Selection', desc: 'User selects automation' },
                { icon: 'fa-sliders-h', title: 'Parameters', desc: 'Custom input values' },
                { icon: 'fa-play-circle', title: 'Execute', desc: 'Automation runs securely' },
                { icon: 'fa-history', title: 'History', desc: 'User-specific automation story' },
              ].map((flow, idx) => (
                <div key={idx} className="bg-white p-8 rounded-xl text-center transition-all duration-300 hover:-translate-y-2"
                     style={{
                       boxShadow: '0 6px 18px rgba(0, 0, 0, 0.06)',
                       borderTop: '4px solid #FF3B30'
                     }}>
                  <i className={`fas ${flow.icon} text-2xl mb-4`} style={{ color: '#FF3B30' }} />
                  <h4 className="font-semibold text-lg mb-2" style={{ color: '#212529' }}>{flow.title}</h4>
                  <p className="text-sm" style={{ color: '#495057' }}>{flow.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Available Automations */}
        <section className="py-24">
          <div className="max-w-6xl mx-auto px-5">
            <h2 className="text-4xl font-bold mb-10 inline-block pb-1"
                style={{
                  background: 'linear-gradient(135deg, #212529, #FF3B30)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
              Available Automations
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                { tag: 'API Automation', title: 'Webhook Processor', desc: 'Trigger backend workflows based on incoming API events.' },
                { tag: 'Workflow', title: 'n8n Integration', desc: 'Connect services and automate data flow visually.' },
                { tag: 'Data', title: 'Report Generator', desc: 'Generate structured reports automatically.' },
              ].map((auto, idx) => (
                <div key={idx} className="p-10 rounded-xl transition-all duration-300 hover:-translate-y-2"
                     style={{
                       background: 'linear-gradient(135deg, #F8F9FA, white)',
                       boxShadow: '0 12px 36px rgba(0, 0, 0, 0.08)'
                     }}>
                  <span className="text-sm font-semibold" style={{ color: '#FF3B30' }}>{auto.tag}</span>
                  <h3 className="text-xl font-semibold mt-3 mb-3" style={{ color: '#212529' }}>{auto.title}</h3>
                  <p style={{ color: '#495057' }}>{auto.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Configure Automation */}
        <section className="py-24" style={{ backgroundColor: '#F8F9FA' }}>
          <div className="max-w-2xl mx-auto px-5">
            <div className="bg-white p-12 rounded-xl"
                 style={{ boxShadow: '0 12px 36px rgba(0, 0, 0, 0.08)' }}>
              <h2 className="text-3xl font-bold mb-8 inline-block pb-1"
                  style={{
                    background: 'linear-gradient(135deg, #212529, #FF3B30)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}>
                Configure Automation
              </h2>

              <label className="block font-semibold mb-1.5" style={{ color: '#212529' }}>Automation Type</label>
              <select className="w-full p-3.5 rounded-md border mb-5 focus:outline-none focus:ring-2"
                      style={{ borderColor: '#E9ECEF' }}
                      defaultValue="webhook">
                <option value="webhook">Webhook Processor</option>
                <option value="n8n">n8n Workflow</option>
                <option value="report">Report Generator</option>
              </select>

              <label className="block font-semibold mb-1.5" style={{ color: '#212529' }}>Parameter 1</label>
              <input type="text" placeholder="API Endpoint / Trigger"
                     className="w-full p-3.5 rounded-md border mb-5 focus:outline-none focus:ring-2"
                     style={{ borderColor: '#E9ECEF' }} />

              <label className="block font-semibold mb-1.5" style={{ color: '#212529' }}>Parameter 2</label>
              <input type="text" placeholder="Threshold / Schedule"
                     className="w-full p-3.5 rounded-md border mb-8 focus:outline-none focus:ring-2"
                     style={{ borderColor: '#E9ECEF' }} />

              <button className="px-8 py-4 rounded-md font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                      style={{
                        background: 'linear-gradient(135deg, #FF3B30, #FF6B63)',
                        boxShadow: '0 8px 24px rgba(255, 59, 48, 0.3)'
                      }}>
                Run Automation
              </button>
            </div>
          </div>
        </section>

        {/* History */}
        <section className="py-24">
          <div className="max-w-3xl mx-auto px-5">
            <h2 className="text-4xl font-bold mb-10 inline-block pb-1"
                style={{
                  background: 'linear-gradient(135deg, #212529, #FF3B30)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
              Sample of Automation
            </h2>

            <div className="space-y-5">
              {[
                { title: 'Webhook Processor', date: 'Executed on 12 Aug 2025' },
                { title: 'n8n Workflow', date: 'Executed on 05 Aug 2025' },
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl"
                     style={{
                       boxShadow: '0 6px 18px rgba(0, 0, 0, 0.06)',
                       borderLeft: '4px solid #005BFF'
                     }}>
                  <h4 className="font-semibold text-lg mb-1" style={{ color: '#212529' }}>{item.title}</h4>
                  <small style={{ color: '#868E96' }}>{item.date}</small>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}