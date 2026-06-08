import Link from "next/link";

export default function Footer() {
  return (
    <footer className="text-white" 
            style={{ background: 'linear-gradient(135deg, #212529 0%, #1A1A1A 100%)' }}>
      <div className="max-w-6xl mx-auto px-5 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          
          {/* Logo & Description Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3 text-white text-2xl font-bold mb-6 hover:opacity-90 transition-opacity">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center relative overflow-hidden"
                   style={{ background: 'linear-gradient(135deg, #FF3B30, #FF6258)' }}>
                <span className="text-white font-bold text-xl font-['Space_Grotesk']">β</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shine" />
              </div>
              <span>
                Beta<span style={{ color: '#FF6258' }}>PID</span> Tech
              </span>
            </Link>
            <p className="text-gray-400 mb-5 text-sm leading-relaxed">
              Bridging industrial engineering with modern software development.
            </p>
            <div className="flex gap-4">
              {[
                { icon: 'fa-linkedin-in', href: '#' },
                { icon: 'fa-twitter', href: '#' },
                { icon: 'fa-github', href: '#' },
                { icon: 'fa-youtube', href: 'https://youtube.com/@betapid?si=eA5Y1BDfwRxXmjgj' }
              ].map((social, idx) => (
                <a key={idx} href={social.href} 
                   className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white transition-all duration-300 hover:bg-[#FF3B30] hover:-translate-y-1">
                  <i className={`fab ${social.icon}`} />
                </a>
              ))}
            </div>
          </div>

          {/* Products Column */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Products</h3>
            <ul className="space-y-3">
              {[
                { label: 'IoT Platform', href: '/iot' },
                { label: 'Automation Studio', href: '/automation' },
                { label: 'Enterprise API', href: '/enterpriseapi' }
              ].map((item, idx) => (
                <li key={idx}>
                  <Link href={item.href} 
                        className="text-gray-400 hover:text-white transition-all duration-300 inline-flex items-center gap-2 text-sm hover:translate-x-1">
                    <i className="fas fa-chevron-right text-xs" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Resources</h3>
            <ul className="space-y-3">
              {[
                { label: 'Documentation', href: '/Documentation' },
                { label: 'Tutorials', href: '/Tutorials' },
                { label: 'Case Studies', href: '/Studies' }
              ].map((item, idx) => (
                <li key={idx}>
                  <Link href={item.href} 
                        className="text-gray-400 hover:text-white transition-all duration-300 inline-flex items-center gap-2 text-sm hover:translate-x-1">
                    <i className="fas fa-chevron-right text-xs" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Company</h3>
            <ul className="space-y-3">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Careers', href: '/Careers' },
                { label: 'Contact', href: '/Contact' },
                { label: 'Support', href: '/Support' },
                { label: 'Terms and Conditions', href: '/terms-and-conditions' },
                { label: 'Privacy Policy', href: '/privacy-policy' },
                { label: 'Refund Policy', href: '/refund-policy' }
                
              ].map((item, idx) => (
                <li key={idx}>
                  <Link href={item.href} 
                        className="text-gray-400 hover:text-white transition-all duration-300 inline-flex items-center gap-2 text-sm hover:translate-x-1">
                    <i className="fas fa-chevron-right text-xs" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center pt-10 border-t border-white/10">
          <p className="text-gray-400 text-sm">
            © 2026 BetaPID Tech. All rights reserved. | Precision Engineering meets Modern Software
          </p>
          {/* <p className="text-gray-500 text-xs mt-2.5 opacity-70">
            ISO 9001:2015 Certified | Patents Pending
          </p> */}
        </div>
      </div>
    </footer>
  );
}