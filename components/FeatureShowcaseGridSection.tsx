import React, { useEffect, useState } from 'react';

// Font imports and global styles injected via style tag for standalone functionality
const GlobalStyles = () => (
  <style jsx global>{`
    @import url('https://fonts.googleapis.com/css2?family=Eb+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Figtree:wght@300;400;500;600;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');

    :root {
      --font-serif: 'Eb Garamond', serif;
      --font-sans: 'Figtree', sans-serif;
      --font-mono: 'Space Mono', monospace;
      --color-cream: #ffffeb;
      --color-dark: #1a1a1a;
      --color-lime: #ccff00;
      --color-lavender: #f0d7ff;
    }

    .font-serif { font-family: var(--font-serif); }
    .font-sans { font-family: var(--font-sans); }
    .font-mono { font-family: var(--font-mono); }

    /* Custom Scroll Animation Utilities */
    .reveal-on-scroll {
      opacity: 0;
      transform: translateY(30px);
      transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    }
    
    .reveal-on-scroll.is-visible {
      opacity: 1;
      transform: translateY(0);
    }

    /* Card Hover Effects */
    .feature-card:hover .card-visual-bg {
      transform: scale(1.05);
    }
    
    .feature-card:hover .icon-float {
      transform: translateY(-10px);
    }

    /* Terminal Typing Animation */
    .typing-cursor::after {
      content: '|';
      animation: blink 1s step-start infinite;
    }

    @keyframes blink {
      50% { opacity: 0; }
    }

    @keyframes spin-slow {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    .animate-spin-slow {
      animation: spin-slow 12s linear infinite;
    }
  `}</style>
);

// SVG Icons
const Icons = {
  Chip: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      <rect x="2" y="2" width="20" height="20" rx="2" />
      <path d="M2 12h20" />
      <path d="M12 2v20" />
      <path d="M6 12v-4h4" />
      <path d="M18 12v4h-4" />
    </svg>
  ),
  Zap: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  Globe: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  Lock: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ),
  ArrowRight: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
};

const FeatureShowcaseGridSection = () => {
  // Fix: Explicitly type the state as a number array
  const [dotOpacities, setDotOpacities] = useState<number[]>([]);

  // Generate random values only on the client side
  useEffect(() => {
    setDotOpacities(Array.from({ length: 72 }).map(() => Math.random()));
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative w-full bg-[#ffffeb] text-[#1a1a1a] overflow-hidden">
      <GlobalStyles />
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-160 h-160 bg-[#ccff00] opacity-5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-5%] w-120 h-120 bg-[#f0d7ff] opacity-10 blur-[100px] rounded-full" />
      </div>

      <div className="relative max-w-[1440px] mx-auto px-5 md:px-10 py-32 md:py-40">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-10 reveal-on-scroll">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#1a1a1a]/10 bg-white/50 backdrop-blur-sm mb-8">
              <span className="w-2 h-2 rounded-full bg-[#ccff00] shadow-[0_0_10px_#ccff00]" />
              <span className="font-sans text-sm font-medium tracking-wide uppercase text-[#1a1a1a]/70">Infrastructure</span>
            </div>
            <h2 className="font-serif text-6xl md:text-[7.5rem] leading-[0.85] tracking-tight text-[#1a1a1a]">
              Compute without <br />
              <span className="italic text-[#1a1a1a]/80">compromise.</span>
            </h2>
          </div>
          <div className="max-w-md mb-4">
            <p className="font-sans text-xl leading-relaxed text-[#1a1a1a]/70">
              Access high-performance H100 clusters instantly. No queues, no hidden fees, just raw power delivered via our global edge network.
            </p>
          </div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card 1: Bare Metal Performance */}
          <div className="feature-card group relative bg-[#1a1a1a] rounded-[2.5rem] p-8 md:p-12 min-h-[500px] flex flex-col justify-between overflow-hidden reveal-on-scroll transition-all duration-500 hover:shadow-2xl hover:shadow-[#1a1a1a]/20">
            {/* Visual Background */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute right-[-20%] top-[-20%] w-[140%] h-[140%] border-1px border-[#ccff00]/20 rounded-full animate-spin-slow" />
              <div className="absolute right-[-10%] top-[-10%] w-[120%] h-[120%] border-1px border-[#ccff00]/10 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '20s' }} />
            </div>

            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-[#ccff00] text-[#1a1a1a] flex items-center justify-center mb-8 icon-float transition-transform duration-500">
                <div className="w-8 h-8"><Icons.Chip /></div>
              </div>
              <h3 className="font-serif text-4xl md:text-5xl text-[#ffffeb] mb-4">Bare Metal H100s</h3>
              <p className="font-sans text-[#ffffeb]/60 text-lg max-w-sm">
                Direct access to NVIDIA H100 Tensor Core GPUs. Bypass virtualization overhead for maximum training throughput.
              </p>
            </div>

            {/* Interactive Visual Element */}
            <div className="relative mt-12 h-48 w-full bg-[#ffffeb]/5 rounded-xl border border-[#ffffeb]/10 overflow-hidden backdrop-blur-sm group-hover:border-[#ccff00]/50 transition-colors duration-300">
              <div className="absolute top-4 left-4 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
              <div className="p-4 pt-12 font-mono text-xs md:text-sm text-[#ccff00]">
                <div className="mb-2 opacity-50">$ nvidia-smi</div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[#ffffeb]">GPU 0:</span> H100-80GB
                    <div className="w-full h-1 bg-[#ffffeb]/20 mt-1 rounded-full overflow-hidden">
                      <div className="h-full bg-[#ccff00] w-[92%] animate-pulse" />
                    </div>
                  </div>
                  <div>
                    <span className="text-[#ffffeb]">Fan:</span> 45%
                    <div className="w-full h-1 bg-[#ffffeb]/20 mt-1 rounded-full overflow-hidden">
                      <div className="h-full bg-[#ccff00] w-[45%]" />
                    </div>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[#ffffeb]">Process:</span> python train.py
                    <span className="typing-cursor ml-1"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Instant Deployment */}
          <div className="feature-card group relative bg-[#f0d7ff] rounded-[2.5rem] p-8 md:p-12 min-h-[500px] flex flex-col justify-between overflow-hidden reveal-on-scroll transition-all duration-500 hover:shadow-2xl hover:shadow-[#f0d7ff]/40" style={{ transitionDelay: '100ms' }}>
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-[#1a1a1a] text-[#ffffeb] flex items-center justify-center mb-8 icon-float transition-transform duration-500">
                <div className="w-8 h-8"><Icons.Zap /></div>
              </div>
              <h3 className="font-serif text-4xl md:text-5xl text-[#1a1a1a] mb-4">Deploy in Seconds</h3>
              <p className="font-sans text-[#1a1a1a]/70 text-lg max-w-sm">
                Pre-configured environments for PyTorch, TensorFlow, and JAX. Spin up a cluster faster than you can make coffee.
              </p>
            </div>

            {/* Interactive Visual Element */}
            <div className="relative mt-12 h-48 w-full flex items-center justify-center">
              <div className="absolute inset-0 bg-white/40 rounded-xl backdrop-blur-sm border border-white/60" />
              <div className="relative z-10 flex items-center gap-4">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-xl bg-[#1a1a1a] flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <span className="font-mono text-xs">GIT</span>
                  </div>
                  <div className="h-8 w-0.5 bg-[#1a1a1a]/20" />
                  <div className="w-12 h-12 rounded-xl bg-[#ccff00] flex items-center justify-center text-[#1a1a1a] shadow-lg group-hover:scale-110 transition-transform duration-300 delay-75">
                    <span className="font-mono text-xs font-bold">BUILD</span>
                  </div>
                  <div className="h-8 w-0.5 bg-[#1a1a1a]/20" />
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[#1a1a1a] shadow-lg border border-[#1a1a1a]/10 group-hover:scale-110 transition-transform duration-300 delay-150">
                    <span className="font-mono text-xs">LIVE</span>
                  </div>
                </div>
                <div className="flex-1 h-32 w-48 bg-[#1a1a1a] rounded-lg p-3 font-mono text-[10px] text-[#ccff00] overflow-hidden opacity-80 shadow-xl transform rotate-3 group-hover:rotate-0 transition-transform duration-500">
                  <div className="text-white mb-1">{'>'} docker run -d</div>
                  <div className="text-gray-400">Pulling image...</div>
                  <div className="text-green-400">Digest: sha256:8b...</div>
                  <div className="text-white mt-2">{'>'} Status: <span className="text-[#ccff00]">Running</span></div>
                  <div className="mt-2 w-full bg-gray-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-[#ccff00] h-full w-full animate-[pulse_2s_infinite]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Global Low Latency */}
          <div className="feature-card group relative bg-[#ffffeb] border-2 border-[#1a1a1a]/10 rounded-[2.5rem] p-8 md:p-12 min-h-[500px] flex flex-col justify-between overflow-hidden reveal-on-scroll transition-all duration-500 hover:border-[#ccff00]" style={{ transitionDelay: '200ms' }}>
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-[#1a1a1a] text-[#ffffeb] flex items-center justify-center mb-8 icon-float transition-transform duration-500">
                <div className="w-8 h-8"><Icons.Globe /></div>
              </div>
              <h3 className="font-serif text-4xl md:text-5xl text-[#1a1a1a] mb-4">Global Edge Network</h3>
              <p className="font-sans text-[#1a1a1a]/70 text-lg max-w-sm">
                Deploy your models close to your users. 35+ regions available with sub-20ms latency guarantees.
              </p>
            </div>

            {/* Interactive Visual Element */}
            <div className="relative mt-12 h-48 w-full rounded-xl overflow-hidden bg-[#1a1a1a]/5">
               {/* Abstract Map Dots */}
               <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 gap-2 p-4 opacity-30">
                  {Array.from({ length: 72 }).map((_, i) => (
                    <div 
                      key={i} 
                      className="w-1 h-1 rounded-full bg-[#1a1a1a]" 
                      style={{ opacity: dotOpacities[i] ?? 0 }} 
                    />
                  ))}
               </div>
               {/* Active Nodes */}
               <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-[#ccff00] rounded-full shadow-[0_0_15px_#ccff00] animate-pulse" />
               <div className="absolute top-1/2 right-1/3 w-3 h-3 bg-[#ccff00] rounded-full shadow-[0_0_15px_#ccff00] animate-pulse delay-700" />
               <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-[#ccff00] rounded-full shadow-[0_0_15px_#ccff00] animate-pulse delay-300" />
               
               {/* Connecting Lines (SVG) */}
               <svg className="absolute inset-0 w-full h-full pointer-events-none">
                 <path d="M100 60 Q 200 20 300 80" fill="none" stroke="#1a1a1a" strokeWidth="1" strokeDasharray="4 4" className="opacity-20" />
                 <path d="M300 80 Q 250 120 350 100" fill="none" stroke="#1a1a1a" strokeWidth="1" strokeDasharray="4 4" className="opacity-20" />
               </svg>

               {/* Floating Card */}
               <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-lg border border-[#1a1a1a]/5 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                 <div className="flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-green-500" />
                   <span className="font-mono text-xs font-bold text-[#1a1a1a]">US-EAST-1: 12ms</span>
                 </div>
               </div>
            </div>
          </div>

          {/* Card 4: Enterprise Security */}
          <div className="feature-card group relative bg-[#1a1a1a] rounded-[2.5rem] p-8 md:p-12 min-h-[500px] flex flex-col justify-between overflow-hidden reveal-on-scroll transition-all duration-500 hover:shadow-2xl hover:shadow-[#ccff00]/10" style={{ transitionDelay: '300ms' }}>
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#ccff00] opacity-5 blur-[80px] rounded-full group-hover:opacity-10 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-[#ccff00] text-[#1a1a1a] flex items-center justify-center mb-8 icon-float transition-transform duration-500">
                <div className="w-8 h-8"><Icons.Lock /></div>
              </div>
              <h3 className="font-serif text-4xl md:text-5xl text-[#ffffeb] mb-4">SOC2 Compliant</h3>
              <p className="font-sans text-[#ffffeb]/60 text-lg max-w-sm">
                Enterprise-grade security with VPC peering, encrypted storage, and granular IAM controls.
              </p>
            </div>

            {/* Interactive Visual Element */}
            <div className="relative mt-12 h-48 w-full flex items-center justify-center">
              <div className="relative w-40 h-40">
                {/* Shield Layers */}
                <div className="absolute inset-0 border-2 border-[#ffffeb]/10 rounded-full animate-[spin_10s_linear_infinite]" />
                <div className="absolute inset-4 border-2 border-[#ccff00]/30 rounded-full animate-[spin_8s_linear_infinite_reverse]" />
                <div className="absolute inset-8 border-2 border-[#ffffeb]/10 rounded-full animate-[spin_6s_linear_infinite]" />
                
                {/* Center Lock */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-[#ffffeb]/5 backdrop-blur-md rounded-xl border border-[#ffffeb]/20 flex items-center justify-center group-hover:bg-[#ccff00] group-hover:text-[#1a1a1a] transition-colors duration-300">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-8 h-8 text-[#ffffeb] group-hover:text-[#1a1a1a]">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </div>
                </div>

                {/* Floating Badges */}
                <div className="absolute -right-8 top-0 bg-[#ccff00] text-[#1a1a1a] text-[10px] font-bold px-2 py-1 rounded transform rotate-12 group-hover:rotate-0 transition-transform duration-300">
                  ENCRYPTED
                </div>
                <div className="absolute -left-4 bottom-4 bg-[#ffffeb] text-[#1a1a1a] text-[10px] font-bold px-2 py-1 rounded transform -rotate-12 group-hover:rotate-0 transition-transform duration-300">
                  ISO 27001
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom CTA */}
        <div className="mt-24 flex justify-center reveal-on-scroll">
          <button className="group relative inline-flex items-center justify-center px-8 py-4 bg-[#1a1a1a] text-[#ffffeb] font-sans font-semibold text-lg rounded-xl overflow-hidden transition-transform duration-200 hover:scale-95">
            <span className="absolute inset-0 w-full h-full bg-linear-to-r from-[#ccff00] to-[#b3e600] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative flex items-center gap-2 group-hover:text-[#1a1a1a] transition-colors duration-300">
              View Full Specs
              <Icons.ArrowRight />
            </span>
          </button>
        </div>

      </div>
    </section>
  );
};

export default FeatureShowcaseGridSection;