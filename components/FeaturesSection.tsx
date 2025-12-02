import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const FeaturesSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    // Copy ref to a variable to ensure cleanup works correctly
    // satisfying react-hooks/exhaustive-deps
    const currentRef = sectionRef.current;

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  // Custom Lime Green Accent based on user request
  const accentColor = '#ccff00'; 

  return (
    <section 
      ref={sectionRef}
      className="relative w-full bg-[#1a1a1a] text-[#ffffeb] py-32 px-5 md:px-10 overflow-hidden font-sans"
      style={{ fontFamily: '"Figtree", sans-serif' }}
    >
      {/* Background Noise/Texture Effect */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>

      <div className="max-w-360 mx-auto relative z-10">
        
        {/* Section Header */}
        <div className={`flex flex-col items-start justify-between md:flex-row md:items-end mb-20 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-3xl">
            <h2 
              className="text-6xl md:text-[5rem] leading-[0.9] font-medium tracking-tight mb-6"
              style={{ fontFamily: '"Eb Garamond", serif' }}
            >
              Compute without <br />
              <span style={{ color: accentColor }}>compromise.</span>
            </h2>
            <p className="text-xl md:text-2xl text-white/60 font-light max-w-xl leading-relaxed">
              Access high-performance H100 & A100 clusters instantly. 
              The infrastructure layer built for the next generation of AI.
            </p>
          </div>
          
          <div className="mt-8 md:mt-0">
            <button 
              className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold transition-all duration-300 ease-out rounded-xl overflow-hidden"
              style={{ backgroundColor: accentColor, color: '#1a1a1a' }}
            >
              <span className="relative z-10 flex items-center gap-2">
                Deploy Cluster
                <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
            </button>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Card 1: Massive Scale (Large Left) */}
          <div 
            className={`md:col-span-7 relative group rounded-[2.5rem] border border-white/10 bg-white/2 overflow-hidden min-h-[500px] transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
          >
            <div className="absolute inset-0 bg-linear-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="p-10 h-full flex flex-col justify-between relative z-10">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-6">
                  <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: accentColor }}></div>
                  <span className="text-sm font-medium tracking-wide uppercase text-white/80">NVIDIA H100 Hopper</span>
                </div>
                <h3 className="text-4xl font-medium mb-4" style={{ fontFamily: '"Eb Garamond", serif' }}>Elastic Scalability</h3>
                <p className="text-lg text-white/60 max-w-md">Scale from a single GPU to thousands of nodes in seconds. Our orchestration layer handles the complexity.</p>
              </div>

              {/* Visual Placeholder: Abstract Server Rack */}
              <div className="relative w-full h-64 mt-8 rounded-2xl overflow-hidden border border-white/5 bg-black">
                <Image 
                  src="https://placehold.co/800x400/111/333?text=GPU+Cluster+Visualization" 
                  alt="GPU Cluster" 
                  fill
                  className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                  unoptimized
                />
                {/* Overlay UI Elements */}
                <div className="absolute bottom-4 left-4 right-4 flex gap-2 z-10">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-1 flex-1 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-full animate-[shimmer_2s_infinite]" style={{ backgroundColor: accentColor, animationDelay: `${i * 0.2}s` }}></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Speed/Latency (Small Right) */}
          <div 
            className={`md:col-span-5 relative group rounded-[2.5rem] border border-white/10 bg-white/2 overflow-hidden min-h-[500px] transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
          >
            <div className="absolute inset-0 bg-linear-to-bl from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="p-10 h-full flex flex-col relative z-10">
              <h3 className="text-4xl font-medium mb-4" style={{ fontFamily: '"Eb Garamond", serif' }}>Flash Boot</h3>
              <p className="text-lg text-white/60 mb-8">Cold boot times under 5 seconds. Don&apos;t pay for idle time waiting for provisioning.</p>
              
              <div className="flex-1 flex items-center justify-center relative">
                {/* Speedometer Graphic Placeholder */}
                <div className="relative w-64 h-64 rounded-full border border-white/10 flex items-center justify-center bg-white/5 backdrop-blur-md group-hover:border-[#ccff00]/50 transition-colors duration-500">
                  <div className="text-center">
                    <span className="block text-6xl font-bold tracking-tighter" style={{ color: accentColor }}>&lt;5s</span>
                    <span className="text-sm text-white/40 uppercase tracking-widest mt-2">Boot Time</span>
                  </div>
                  {/* Decorative Ring */}
                  <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="1" className="text-white/5" />
                    <circle cx="50" cy="50" r="48" fill="none" stroke={accentColor} strokeWidth="2" strokeDasharray="300" strokeDashoffset="60" className="opacity-50" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Developer Experience (Small Left) */}
          <div 
            className={`md:col-span-5 relative group rounded-[2.5rem] border border-white/10 bg-white/2 overflow-hidden min-h-[400px] transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
          >
            <div className="p-10 h-full flex flex-col relative z-10">
              <h3 className="text-4xl font-medium mb-4" style={{ fontFamily: '"Eb Garamond", serif' }}>API First</h3>
              <p className="text-lg text-white/60 mb-8">Programmatic control over your infrastructure. Integrate directly into your CI/CD pipeline.</p>
              
              <div className="mt-auto rounded-xl bg-[#0a0a0a] border border-white/10 p-6 font-mono text-sm shadow-2xl group-hover:translate-y-[-5px] transition-transform duration-300">
                <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
                </div>
                <div className="space-y-2" style={{ fontFamily: '"Monaspace Neon", monospace' }}>
                  <div className="flex">
                    <span className="text-white/30 mr-4">1</span>
                    <span style={{ color: accentColor }}>$ flow</span>
                    <span className="text-white"> gpu create --type h100</span>
                  </div>
                  <div className="flex">
                    <span className="text-white/30 mr-4">2</span>
                    <span className="text-white/50">Provisioning cluster...</span>
                  </div>
                  <div className="flex">
                    <span className="text-white/30 mr-4">3</span>
                    <span className="text-white/50">Allocating IP...</span>
                  </div>
                  <div className="flex">
                    <span className="text-white/30 mr-4">4</span>
                    <span style={{ color: accentColor }}>✓ Ready in 3.2s</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Global Network (Large Right) */}
          <div 
            className={`md:col-span-7 relative group rounded-[2.5rem] border border-white/10 bg-white/2 overflow-hidden min-h-[400px] transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
          >
            <div className="absolute inset-0 bg-linear-to-t from-[#1a1a1a] via-transparent to-transparent z-10"></div>
            
            <div className="absolute inset-0 opacity-40">
               <Image 
                  src="https://placehold.co/800x600/050505/333?text=Global+Map+Network" 
                  alt="Global Network" 
                  fill
                  className="object-cover grayscale invert"
                  unoptimized
                />
            </div>

            <div className="p-10 h-full flex flex-col justify-end relative z-20">
              <div className="flex flex-wrap gap-3 mb-6">
                {['US-East', 'EU-West', 'Asia-Pacific', 'SA-East'].map((region) => (
                  <span key={region} className="px-3 py-1 rounded-full border border-white/10 bg-black/50 backdrop-blur-md text-xs font-medium text-white/70">
                    {region}
                  </span>
                ))}
              </div>
              <h3 className="text-4xl font-medium mb-4" style={{ fontFamily: '"Eb Garamond", serif' }}>Global Low Latency</h3>
              <p className="text-lg text-white/60 max-w-lg">
                Deploy your models closer to your users. Our edge network ensures minimal latency for real-time inference applications.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom CTA Strip */}
        <div className={`mt-6 p-8 rounded-3xl bg-[#222] border border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center bg-white/5">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white">SOC2 Type II Certified</h4>
              <p className="text-sm text-white/50">Enterprise-grade security and compliance built-in.</p>
            </div>
          </div>
          <a href="#" className="text-sm font-medium hover:text-white transition-colors border-b border-transparent hover:border-[#ccff00]" style={{ color: accentColor }}>
            Read Security Report &rarr;
          </a>
        </div>

      </div>

      <style jsx global>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  );
};

export default FeaturesSection;