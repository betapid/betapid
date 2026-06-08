import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import styles from "./page.module.css";

export default function HomePage() {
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
        <section className="relative overflow-hidden text-center pt-44 pb-28">
          <div className="max-w-4xl mx-auto px-5 relative z-10">
            <h1 className={`text-6xl md:text-7xl font-bold leading-tight mb-6 ${styles.fadeInUp}`}
                style={{
                  background: 'linear-gradient(135deg, #212529 0%, #FF3B30 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
              Build & Automate Everything
            </h1>
            <p className={`text-xl text-gray-600 max-w-2xl mx-auto mb-10 ${styles.fadeInUp} ${styles.delay200}`}>
              Bridging engineering with modern software development to create seamless, intelligent
              automation systems for the future.
            </p>
            <div className={`flex gap-4 justify-center mb-20 ${styles.fadeInUp} ${styles.delay400}`}>
              <button className="inline-flex items-center gap-2.5 px-8 py-4 rounded-md font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                      style={{
                        background: 'linear-gradient(135deg, #FF3B30, #FF6258)',
                        boxShadow: '0 8px 24px rgba(255, 59, 48, 0.3)'
                      }}>
                <i className="fas fa-play-circle"></i> Start Free Trial
              </button>
            </div>

            {/* PID Visualization */}
            <div className="relative h-72 max-w-4xl mx-auto mt-16">
              {/* Nodes */}
              {[
                { top: '50%', left: '15%', delay: 0 },
                { top: '20%', left: '35%', delay: 0.3 },
                { top: '80%', left: '35%', delay: 0.6 },
                { top: '50%', left: '55%', delay: 0.9 },
                { top: '20%', left: '75%', delay: 1.2 },
                { top: '80%', left: '75%', delay: 1.5 }
              ].map((node, i) => (
                <div key={i} 
                     className={`absolute w-6 h-6 rounded-full z-10 ${styles.pulseNode}`}
                     style={{
                       background: 'linear-gradient(135deg, #FF3B30, #FF6258)',
                       boxShadow: '0 0 20px rgba(255, 59, 48, 0.7)',
                       animationDelay: `${node.delay}s`,
                       top: node.top,
                       left: node.left,
                       transform: 'translate(-50%, -50%)'
                     }} />
              ))}
              
              {/* Connection Lines */}
              <div className="absolute h-0.5 opacity-70" style={{ width: '200px', top: '50%', left: '15%', background: 'linear-gradient(90deg, #FF3B30, #FF6258)' }} />
              <div className="absolute w-0.5 opacity-70" style={{ height: '150px', top: '20%', left: '35%', background: 'linear-gradient(180deg, #FF3B30, #FF6258)' }} />
              <div className="absolute w-0.5 opacity-70" style={{ height: '150px', top: '50%', left: '35%', background: 'linear-gradient(180deg, #FF6258, #FF3B30)' }} />
              <div className="absolute h-0.5 opacity-70" style={{ width: '200px', top: '50%', left: '55%', background: 'linear-gradient(90deg, #FF3B30, #FF6258)' }} />
              <div className="absolute w-0.5 opacity-70" style={{ height: '150px', top: '20%', left: '75%', background: 'linear-gradient(180deg, #FF3B30, #FF6258)' }} />
              <div className="absolute w-0.5 opacity-70" style={{ height: '150px', top: '50%', left: '75%', background: 'linear-gradient(180deg, #FF6258, #FF3B30)' }} />

              {/* Animated Pulses */}
              {[...Array(3)].map((_, i) => (
                <div key={`pulse-${i}`} className={`${styles.pidPulse}`}
                     style={{
                       top: '50%',
                       left: '15%',
                       animationDelay: `${i * 1.5}s`,
                       '--start-left': '15%',
                       '--end-left': '75%'
                     } as React.CSSProperties} />
              ))}
            </div>
          </div>
        </section>

        {/* Hardware Section */}
        <section id="hardware" className="py-24 bg-gray-50">
          <div className="max-w-6xl mx-auto px-5">
            <div className={`text-center max-w-3xl mx-auto mb-20 ${styles.fadeInUp}`}>
              <h2 className="text-5xl font-bold mb-4"
                  style={{
                    background: 'linear-gradient(135deg, #212529 0%, #FF3B30 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}>
                Industrial-Grade Hardware
              </h2>
              <div className="h-1 w-20 mx-auto mb-10 rounded-sm" 
                   style={{ background: 'linear-gradient(90deg, #FF3B30, #0066FF)' }} />
              <p className="text-lg text-gray-600">
                Premium electronic components and sensors designed for precision engineering and industrial applications.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* PID Controllers Card */}
              <div className={`bg-white rounded-xl overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-2.5 hover:shadow-xl flex flex-col ${styles.cardReveal}`}
                   style={{ animationDelay: `0s` }}>
                <div className="h-48 flex items-center justify-center relative overflow-hidden"
                     style={{ background: 'linear-gradient(135deg, #F1F3F5, white)' }}>
                  <div className="absolute inset-0" 
                       style={{ background: 'linear-gradient(135deg, rgba(255, 59, 48, 0.05) 0%, rgba(0, 102, 255, 0.05) 100%)' }} />
                  <i className={`fas fa-microchip text-6xl relative z-10 ${styles.iconHover}`}
                     style={{
                       background: 'linear-gradient(135deg, #FF3B30, #0066FF)',
                       WebkitBackgroundClip: 'text',
                       WebkitTextFillColor: 'transparent',
                       backgroundClip: 'text'
                     }} />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-semibold mb-3">PID Controllers</h3>
                  <p className="text-gray-600 text-sm mb-5 flex-grow">High-precision controllers with adaptive tuning algorithms for optimal process control.</p>
                  <ul className="space-y-2">
                    {['Adaptive tuning algorithms', '0.01% accuracy', 'Dual redundancy'].map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2.5 text-sm py-2 border-b border-gray-100 last:border-0 group/feature">
                        <i className="fas fa-check text-xs transition-all duration-300 group-hover/feature:scale-110" style={{ color: '#FF3B30' }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* IoT Sensors Card */}
              <div className={`bg-white rounded-xl overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-2.5 hover:shadow-xl flex flex-col ${styles.cardReveal}`}
                   style={{ animationDelay: `0.1s` }}>
                <div className="h-48 flex items-center justify-center relative overflow-hidden"
                     style={{ background: 'linear-gradient(135deg, #F1F3F5, white)' }}>
                  <div className="absolute inset-0" 
                       style={{ background: 'linear-gradient(135deg, rgba(255, 59, 48, 0.05) 0%, rgba(0, 102, 255, 0.05) 100%)' }} />
                  <i className={`fas fa-tachometer-alt text-6xl relative z-10 ${styles.iconHover}`}
                     style={{
                       background: 'linear-gradient(135deg, #FF3B30, #0066FF)',
                       WebkitBackgroundClip: 'text',
                       WebkitTextFillColor: 'transparent',
                       backgroundClip: 'text'
                     }} />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-semibold mb-3">IoT Sensors</h3>
                  <p className="text-gray-600 text-sm mb-5 flex-grow">Industrial-grade sensors with real-time monitoring and data logging capabilities.</p>
                  <ul className="space-y-2">
                    {['Real-time monitoring', 'IP67 rated', 'Wireless connectivity'].map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2.5 text-sm py-2 border-b border-gray-100 last:border-0 group/feature">
                        <i className="fas fa-check text-xs transition-all duration-300 group-hover/feature:scale-110" style={{ color: '#FF3B30' }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Edge Compute Nodes Card */}
              <div className={`bg-white rounded-xl overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-2.5 hover:shadow-xl flex flex-col ${styles.cardReveal}`}
                   style={{ animationDelay: `0.2s` }}>
                <div className="h-48 flex items-center justify-center relative overflow-hidden"
                     style={{ background: 'linear-gradient(135deg, #F1F3F5, white)' }}>
                  <div className="absolute inset-0" 
                       style={{ background: 'linear-gradient(135deg, rgba(255, 59, 48, 0.05) 0%, rgba(0, 102, 255, 0.05) 100%)' }} />
                  <i className={`fas fa-server text-6xl relative z-10 ${styles.iconHover}`}
                     style={{
                       background: 'linear-gradient(135deg, #FF3B30, #0066FF)',
                       WebkitBackgroundClip: 'text',
                       WebkitTextFillColor: 'transparent',
                       backgroundClip: 'text'
                     }} />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-semibold mb-3">Edge Compute Nodes</h3>
                  <p className="text-gray-600 text-sm mb-5 flex-grow">Distributed computing units for local data processing and reduced latency.</p>
                  <ul className="space-y-2">
                    {['Local data processing', '<5ms latency', 'Fail-safe operation'].map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2.5 text-sm py-2 border-b border-gray-100 last:border-0 group/feature">
                        <i className="fas fa-check text-xs transition-all duration-300 group-hover/feature:scale-110" style={{ color: '#FF3B30' }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Software Section */}
        <section id="software" className="py-24">
          <div className="max-w-6xl mx-auto px-5">
            <div className={`text-center max-w-3xl mx-auto mb-20 ${styles.fadeInUp}`}>
              <h2 className="text-5xl font-bold mb-4"
                  style={{
                    background: 'linear-gradient(135deg, #212529 0%, #FF3B30 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}>
                Modern Software Platform
              </h2>
              <div className="h-1 w-20 mx-auto mb-10 rounded-sm" 
                   style={{ background: 'linear-gradient(90deg, #FF3B30, #0066FF)' }} />
              <p className="text-lg text-gray-600">
                Turn your ideas into professional websites, powerful applications, and automated workflows using AI-powered tools. BetaPID helps businesses, startups, and creators build faster, customize freely, and scale confidently — all from a single platform.
              </p>
            </div>
          </div>
        </section>

        {/* Automation Section */}
        <section id="automation" className="py-24 bg-gray-50">
          <div className="max-w-6xl mx-auto px-5">
            <div className={`text-center max-w-3xl mx-auto mb-20 ${styles.fadeInUp}`}>
              <h2 className="text-5xl font-bold mb-4"
                  style={{
                    background: 'linear-gradient(135deg, #212529 0%, #FF3B30 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}>
                Intelligent Automation
              </h2>
              <div className="h-1 w-20 mx-auto mb-10 rounded-sm" 
                   style={{ background: 'linear-gradient(90deg, #FF3B30, #0066FF)' }} />
              <p className="text-lg text-gray-600">
                Visual workflow automation with AI-powered decision making for complex industrial processes.
              </p>
            </div>

            <div className="flex flex-wrap justify-center items-start gap-10 mt-16 relative">
              {/* Connecting Line for Desktop */}
              <div className="hidden md:block absolute top-14 left-[calc(25%-40px)] w-[calc(50%+80px)] h-0.5 bg-gradient-to-r from-red-500 to-blue-500 opacity-30" />
              
              {/* Data Collection */}
              <div className={`text-center px-5 relative z-10 flex-1 min-w-[200px] max-w-[250px] group ${styles.flowStepReveal}`}
                   style={{ animationDelay: `0s` }}>
                <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-5 shadow-md border-[3px] border-white transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                     style={{ 
                       background: 'linear-gradient(135deg, white, #F1F3F5)',
                       boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)'
                     }}>
                  <i className={`fas fa-signal text-4xl transition-all duration-300 group-hover:scale-110`}
                     style={{
                       background: 'linear-gradient(135deg, #FF3B30, #0066FF)',
                       WebkitBackgroundClip: 'text',
                       WebkitTextFillColor: 'transparent',
                       backgroundClip: 'text'
                     }} />
                </div>
                <h3 className="text-lg font-semibold mb-2">Data Collection</h3>
                <p className="text-gray-600 text-sm">Sensors gather real-time operational data from all connected devices.</p>
              </div>

              {/* AI Analysis */}
              <div className={`text-center px-5 relative z-10 flex-1 min-w-[200px] max-w-[250px] group ${styles.flowStepReveal}`}
                   style={{ animationDelay: `0.15s` }}>
                <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-5 shadow-md border-[3px] border-white transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                     style={{ 
                       background: 'linear-gradient(135deg, white, #F1F3F5)',
                       boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)'
                     }}>
                  <i className={`fas fa-brain text-4xl transition-all duration-300 group-hover:scale-110`}
                     style={{
                       background: 'linear-gradient(135deg, #FF3B30, #0066FF)',
                       WebkitBackgroundClip: 'text',
                       WebkitTextFillColor: 'transparent',
                       backgroundClip: 'text'
                     }} />
                </div>
                <h3 className="text-lg font-semibold mb-2">AI Analysis</h3>
                <p className="text-gray-600 text-sm">Machine learning models process and analyze data for patterns.</p>
              </div>

              {/* Decision Engine */}
              <div className={`text-center px-5 relative z-10 flex-1 min-w-[200px] max-w-[250px] group ${styles.flowStepReveal}`}
                   style={{ animationDelay: `0.3s` }}>
                <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-5 shadow-md border-[3px] border-white transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                     style={{ 
                       background: 'linear-gradient(135deg, white, #F1F3F5)',
                       boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)'
                     }}>
                  <i className={`fas fa-cogs text-4xl transition-all duration-300 group-hover:scale-110`}
                     style={{
                       background: 'linear-gradient(135deg, #FF3B30, #0066FF)',
                       WebkitBackgroundClip: 'text',
                       WebkitTextFillColor: 'transparent',
                       backgroundClip: 'text'
                     }} />
                </div>
                <h3 className="text-lg font-semibold mb-2">Decision Engine</h3>
                <p className="text-gray-600 text-sm">Automated decisions based on PID logic and predictive algorithms.</p>
              </div>

              {/* Automated Actions */}
              <div className={`text-center px-5 relative z-10 flex-1 min-w-[200px] max-w-[250px] group ${styles.flowStepReveal}`}
                   style={{ animationDelay: `0.45s` }}>
                <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-5 shadow-md border-[3px] border-white transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                     style={{ 
                       background: 'linear-gradient(135deg, white, #F1F3F5)',
                       boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)'
                     }}>
                  <i className={`fas fa-bolt text-4xl transition-all duration-300 group-hover:scale-110`}
                     style={{
                       background: 'linear-gradient(135deg, #FF3B30, #0066FF)',
                       WebkitBackgroundClip: 'text',
                       WebkitTextFillColor: 'transparent',
                       backgroundClip: 'text'
                     }} />
                </div>
                <h3 className="text-lg font-semibold mb-2">Automated Actions</h3>
                <p className="text-gray-600 text-sm">Systems adjust in real-time without human intervention.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="max-w-6xl mx-auto px-5">
            <div className={`relative overflow-hidden rounded-[20px] p-12 md:p-20 text-center border border-gray-200 ${styles.ctaReveal}`}
                 style={{ background: 'linear-gradient(135deg, #F8F9FA 0%, white 100%)' }}>
              <div className="absolute top-0 left-0 w-full h-1" 
                   style={{ background: 'linear-gradient(90deg, #FF3B30, #0066FF, #20C997)' }} />
              
              {/* Animated background circles */}
              <div className={`absolute -top-20 -right-20 w-64 h-64 rounded-full ${styles.pulseBg}`}
                   style={{ background: 'radial-gradient(circle, rgba(255,59,48,0.05) 0%, transparent 70%)' }} />
              <div className={`absolute -bottom-20 -left-20 w-64 h-64 rounded-full ${styles.pulseBg2}`}
                   style={{ background: 'radial-gradient(circle, rgba(0,102,255,0.05) 0%, transparent 70%)' }} />
              
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5 relative z-10"
                  style={{
                    background: 'linear-gradient(135deg, #212529 0%, #FF3B30 50%, #0066FF 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}>
                Ready to Transform Your Operations?
              </h2>
              <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto mb-10 relative z-10">
                Join hundreds of engineering teams who have automated their systems with BetaPID Tech's unified platform.
              </p>
              <button className="inline-flex items-center gap-2.5 px-8 md:px-10 py-4 md:py-5 rounded-md font-semibold text-white text-base md:text-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group relative z-10"
                      style={{
                        background: 'linear-gradient(135deg, #FF3B30, #FF6258)',
                        boxShadow: '0 8px 24px rgba(255, 59, 48, 0.3)'
                      }}>
                <i className="fas fa-rocket transition-transform duration-300 group-hover:rotate-12"></i> Start Your Free Trial
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}