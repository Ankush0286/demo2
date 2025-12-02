import React from 'react';
import { EB_Garamond, Figtree, Space_Mono } from 'next/font/google';

// Font configurations based on Design Guide
const ebGaramond = EB_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-eb-garamond',
});

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-figtree',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono',
});

const CtaSection = () => {
  return (
    <section
      className={`
        ${ebGaramond.variable} ${figtree.variable} ${spaceMono.variable}
        relative w-full bg-[#ffffeb] py-20 md:py-32 lg:py-40 px-5 md:px-10 overflow-hidden
      `}
    >
      {/* Inline Styles for specific animations without external libraries */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
            100% { transform: translateY(0px); }
          }
          @keyframes glow-pulse {
            0% { opacity: 0.3; transform: scale(1); }
            50% { opacity: 0.6; transform: scale(1.1); }
            100% { opacity: 0.3; transform: scale(1); }
          }
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .bg-grid-pattern {
            background-image: linear-gradient(to right, #333 1px, transparent 1px),
                              linear-gradient(to bottom, #333 1px, transparent 1px);
            background-size: 40px 40px;
            mask-image: radial-gradient(circle at center, black 40%, transparent 100%);
          }
        `
      }} />

      {/* Main Container - Dark Card on Light Background for Contrast */}
      <div className="relative w-full max-w-360 mx-auto bg-[#1a1a1a] rounded-[2.5rem] md:rounded-[5rem] overflow-hidden isolate shadow-2xl">
        
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-20 bg-grid-pattern"></div>
          
          {/* Lime Green Glow Orb */}
          <div 
            className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#ccff00] blur-[120px] opacity-20 mix-blend-screen"
            style={{ animation: 'glow-pulse 8s infinite ease-in-out' }}
          ></div>
        </div>

        {/* Content Wrapper */}
        <div className="relative z-10 flex flex-col items-center justify-center px-6 py-20 md:py-32 lg:py-40 text-center">
          
          {/* Badge / Tag */}
          <div className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#ccff00]/30 bg-[#ccff00]/10 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ccff00] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ccff00]"></span>
            </span>
            <span className="font-sans text-sm font-medium text-[#ccff00] tracking-wide uppercase">
              H100 Clusters Available Now
            </span>
          </div>

          {/* Headline */}
          <h2 className="font-serif text-[#ffffeb] text-5xl md:text-7xl lg:text-[7.5rem] leading-[0.9] md:leading-[0.85] tracking-tight max-w-5xl mx-auto mb-8">
            Compute power that <br className="hidden md:block" />
            <span className="italic text-[#ccff00]">defies limits.</span>
          </h2>

          {/* Subtitle */}
          <p className="font-sans text-[#ffffeb]/70 text-lg md:text-xl lg:text-2xl max-w-2xl mx-auto mb-12 leading-relaxed">
            Stop waiting in queue. Deploy high-performance GPU clusters in seconds. 
            Simple pricing, instant scalability, and zero infrastructure headaches.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
            {/* Primary Button (Lime Green Accent) */}
            <button className="group relative inline-flex items-center justify-center px-8 py-4 bg-[#ccff00] text-[#1a1a1a] font-sans font-semibold text-lg rounded-xl border-2 border-[#ccff00] transition-all duration-300 hover:scale-[0.98] hover:shadow-[0_0_20px_rgba(204,255,0,0.4)] w-full md:w-auto min-w-[200px]">
              <span>Deploy Cluster</span>
              <svg 
                className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </button>

            {/* Secondary Button (Transparent/Outline) */}
            <button className="group inline-flex items-center justify-center px-8 py-4 bg-transparent text-[#ffffeb] font-sans font-semibold text-lg rounded-xl border-2 border-[#ffffeb]/20 transition-all duration-300 hover:bg-[#ffffeb]/10 hover:border-[#ffffeb] w-full md:w-auto min-w-[200px]">
              <span>View Pricing</span>
            </button>
          </div>

          {/* Code Snippet Visual (Wow Factor) */}
          <div 
            className="mt-16 md:mt-24 w-full max-w-3xl mx-auto text-left bg-[#000000]/40 backdrop-blur-md border border-[#ffffff]/10 rounded-xl p-6 md:p-8 shadow-2xl transform transition-transform hover:scale-[1.01] duration-500"
            style={{ animation: 'float 6s ease-in-out infinite' }}
          >
            <div className="flex items-center gap-2 mb-4 border-b border-[#ffffff]/10 pb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              <span className="ml-auto font-mono text-xs text-[#ffffeb]/40">bash — 80x24</span>
            </div>
            <div className="font-mono text-sm md:text-base space-y-2">
              <div className="flex">
                <span className="text-[#ccff00] mr-2">➜</span>
                <span className="text-[#ffffeb]">flow gpu create --type=h100 --count=8</span>
              </div>
              <div className="text-[#ffffeb]/60">
                Provisioning cluster... <span className="text-[#ccff00]">Done (1.2s)</span>
              </div>
              <div className="text-[#ffffeb]/60">
                Allocating IP addresses... <span className="text-[#ccff00]">Done</span>
              </div>
              <div className="text-[#ffffeb]/60">
                Establishing secure tunnel... <span className="text-[#ccff00]">Connected</span>
              </div>
              <div className="flex mt-4">
                <span className="text-[#ccff00] mr-2">➜</span>
                <span className="text-[#ffffeb] animate-pulse">_</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CtaSection;