import React, { useState, useEffect } from 'react';

export default function NavBarSection() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Design Tokens
  const colors = {
    background: '#ffffeb', // Cream
    text: '#1a1a1a', // Near Black
    accent: '#ccff00', // Lime Green (User Request)
    border: 'rgba(26, 26, 26, 0.1)',
  };

  const fonts = {
    serif: '"Eb Garamond", serif',
    sans: '"Figtree", sans-serif',
  };

  return (
    <>
      {/* Inject Fonts for standalone functionality */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Eb+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Figtree:wght@300;400;500;600;700&display=swap');
        
        .nav-link-hover {
          position: relative;
        }
        .nav-link-hover::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -4px;
          left: 0;
          background-color: #1a1a1a;
          transition: width 0.3s ease;
        }
        .nav-link-hover:hover::after {
          width: 100%;
        }
        
        @keyframes slideDown {
          from { transform: translateY(-10px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-down {
          animation: slideDown 0.3s ease-out forwards;
        }
      `}</style>

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          isScrolled 
            ? 'py-4 shadow-sm' 
            : 'py-6 bg-transparent'
        }`}
        style={{
          backgroundColor: isScrolled ? 'rgba(255, 255, 235, 0.9)' : 'transparent',
          backdropFilter: isScrolled ? 'blur(12px)' : 'none',
          borderBottom: isScrolled ? `1px solid ${colors.border}` : 'none',
        }}
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 flex items-center justify-between">
          
          {/* Logo Area */}
          <a href="#" className="flex items-center gap-2 group z-50 relative">
            <div className="w-10 h-10 bg-[#1a1a1a] rounded-lg flex items-center justify-center text-[#ccff00] transition-transform duration-300 group-hover:rotate-12">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                <line x1="6" y1="6" x2="6.01" y2="6"></line>
                <line x1="6" y1="18" x2="6.01" y2="18"></line>
              </svg>
            </div>
            <span 
              className="text-2xl font-bold tracking-tight"
              style={{ fontFamily: fonts.serif, color: colors.text }}
            >
              Nebula<span className="italic font-light">GPU</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {['Products', 'Solutions', 'Pricing', 'Docs'].map((item) => (
              <div 
                key={item}
                className="relative group"
                onMouseEnter={() => setActiveDropdown(item)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button 
                  className="flex items-center gap-1 text-base font-medium transition-colors duration-200"
                  style={{ fontFamily: fonts.sans, color: colors.text }}
                >
                  {item}
                  <svg 
                    width="16" 
                    height="16" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    className={`transition-transform duration-300 ${activeDropdown === item ? 'rotate-180' : ''}`}
                  >
                    <path d="M6 9l6 6 6-6"/>
                  </svg>
                </button>

                {/* Dropdown Menu (Simple implementation for demo) */}
                {activeDropdown === item && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-6 w-64 animate-slide-down">
                    <div 
                      className="p-4 rounded-2xl shadow-xl border border-[#1a1a1a]/5 overflow-hidden"
                      style={{ backgroundColor: '#ffffeb' }}
                    >
                      <div className="flex flex-col gap-2">
                        {['H100 Clusters', 'A100 Instances', 'Serverless Inference'].map((subItem) => (
                          <a 
                            key={subItem} 
                            href="#" 
                            className="block px-4 py-3 rounded-xl hover:bg-[#1a1a1a]/5 transition-colors text-sm font-medium"
                            style={{ fontFamily: fonts.sans, color: colors.text }}
                          >
                            {subItem}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <a 
              href="#" 
              className="text-base font-medium nav-link-hover"
              style={{ fontFamily: fonts.sans, color: colors.text }}
            >
              Log in
            </a>
            <a 
              href="#"
              className="relative inline-flex items-center justify-center px-6 py-3 overflow-hidden font-semibold transition-all duration-300 rounded-xl group hover:scale-95"
              style={{ 
                backgroundColor: colors.accent, 
                color: colors.text,
                fontFamily: fonts.sans,
                border: `2px solid ${colors.border}`
              }}
            >
              <span className="absolute top-0 left-0 w-full h-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
              <span className="relative flex items-center gap-2">
                Deploy Console
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden z-50 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className="w-6 h-5 flex flex-col justify-between relative">
              <span 
                className={`w-full h-0.5 bg-[#1a1a1a] transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}
              ></span>
              <span 
                className={`w-full h-0.5 bg-[#1a1a1a] transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}
              ></span>
              <span 
                className={`w-full h-0.5 bg-[#1a1a1a] transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2.5' : ''}`}
              ></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div 
          className={`fixed inset-0 bg-[#ffffeb] z-40 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] lg:hidden flex flex-col pt-32 px-6 ${
            isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <div className="flex flex-col gap-6">
            {['Products', 'Solutions', 'Pricing', 'Docs', 'Log in'].map((item, idx) => (
              <a 
                key={item}
                href="#" 
                className="text-4xl font-medium border-b border-[#1a1a1a]/10 pb-4"
                style={{ 
                  fontFamily: fonts.serif, 
                  color: colors.text,
                  opacity: 0,
                  animation: isMobileMenuOpen ? `slideDown 0.5s ease forwards ${idx * 0.1}s` : 'none'
                }}
              >
                {item}
              </a>
            ))}
            <a 
              href="#"
              className="mt-4 w-full py-4 rounded-full text-center text-lg font-bold border-2 border-[#1a1a1a]/10"
              style={{ 
                backgroundColor: colors.accent, 
                color: colors.text,
                fontFamily: fonts.sans,
                opacity: 0,
                animation: isMobileMenuOpen ? `slideDown 0.5s ease forwards 0.5s` : 'none'
              }}
            >
              Deploy Console
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}