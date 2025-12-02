import React from 'react';

export default function FooterSection() {
  return (
    <footer className="relative w-full bg-[#1a1a1a] text-[#ffffeb] overflow-hidden pt-20 pb-8 rounded-t-[2.5rem] mt-12">
      {/* Font Injection for Standalone usage */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Eb+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Figtree:wght@300;400;500;600;700&family=Monaspace+Neon&display=swap');
        
        .font-serif-heading { font-family: 'Eb Garamond', serif; }
        .font-sans-body { font-family: 'Figtree', sans-serif; }
        .font-mono-code { font-family: 'Monaspace Neon', monospace; }
        
        .gpu-glow {
          background: radial-gradient(circle at center, rgba(204, 255, 0, 0.15) 0%, rgba(26, 26, 26, 0) 70%);
        }
        
        .marquee-text {
          animation: scroll 20s linear infinite;
        }
        
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}} />

      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[500px] gpu-glow pointer-events-none blur-3xl opacity-60" />
      
      <div className="container mx-auto px-6 md:px-10 relative z-10">
        
        {/* Pre-Footer CTA */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between border-b border-[#ffffeb]/10 pb-16 mb-16 gap-10">
          <div className="max-w-2xl">
            <h2 className="font-serif-heading text-5xl md:text-7xl lg:text-[5rem] leading-[0.9] tracking-tight mb-6">
              Compute power, <br />
              <span className="italic text-[#ccff00]">unleashed.</span>
            </h2>
            <p className="font-sans-body text-lg md:text-xl text-[#ffffeb]/70 max-w-md">
              Access high-performance H100 clusters instantly. No queues, no hidden fees. Just raw power.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            <button className="group relative inline-flex items-center justify-center px-8 py-4 bg-[#ccff00] text-[#1a1a1a] font-sans-body font-semibold text-lg rounded-full transition-transform duration-300 hover:scale-95 hover:shadow-[0_0_20px_rgba(204,255,0,0.4)]">
              <span>Deploy Cluster</span>
              <svg className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </button>
            <button className="group inline-flex items-center justify-center px-8 py-4 bg-transparent border border-[#ffffeb]/20 text-[#ffffeb] font-sans-body font-medium text-lg rounded-full transition-all duration-300 hover:bg-[#ffffeb]/5 hover:border-[#ffffeb]/40">
              <span>View Pricing</span>
            </button>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-[#ccff00] rounded-lg flex items-center justify-center">
                  <div className="w-3 h-3 bg-[#1a1a1a] rounded-sm" />
                </div>
                <span className="font-sans-body font-bold text-2xl tracking-tight">Nebula<span className="text-[#ccff00]">GPU</span></span>
              </div>
              <p className="font-sans-body text-[#ffffeb]/60 mb-8 max-w-xs">
                The decentralized cloud for machine learning training and inference scaling.
              </p>
            </div>
            
            {/* Status Indicator */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#ffffeb]/5 border border-[#ffffeb]/10 w-fit">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ccff00] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#ccff00]"></span>
              </span>
              <span className="font-mono-code text-xs text-[#ccff00] tracking-wide uppercase">All Systems Operational</span>
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-2">
            <h4 className="font-sans-body font-semibold text-[#ffffeb] mb-6">Platform</h4>
            <ul className="space-y-4 font-sans-body text-[#ffffeb]/60">
              <li><a href="#" className="hover:text-[#ccff00] transition-colors duration-200">H100 Clusters</a></li>
              <li><a href="#" className="hover:text-[#ccff00] transition-colors duration-200">A100 Instances</a></li>
              <li><a href="#" className="hover:text-[#ccff00] transition-colors duration-200">Spot Pricing</a></li>
              <li><a href="#" className="hover:text-[#ccff00] transition-colors duration-200">Marketplace</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-sans-body font-semibold text-[#ffffeb] mb-6">Resources</h4>
            <ul className="space-y-4 font-sans-body text-[#ffffeb]/60">
              <li><a href="#" className="hover:text-[#ccff00] transition-colors duration-200">Documentation</a></li>
              <li><a href="#" className="hover:text-[#ccff00] transition-colors duration-200">API Reference</a></li>
              <li><a href="#" className="hover:text-[#ccff00] transition-colors duration-200">Community</a></li>
              <li><a href="#" className="hover:text-[#ccff00] transition-colors duration-200">Blog</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-sans-body font-semibold text-[#ffffeb] mb-6">Company</h4>
            <ul className="space-y-4 font-sans-body text-[#ffffeb]/60">
              <li><a href="#" className="hover:text-[#ccff00] transition-colors duration-200">About</a></li>
              <li><a href="#" className="hover:text-[#ccff00] transition-colors duration-200">Careers</a> <span className="text-[10px] bg-[#ccff00] text-[#1a1a1a] px-1.5 py-0.5 rounded ml-1 font-bold">HIRING</span></li>
              <li><a href="#" className="hover:text-[#ccff00] transition-colors duration-200">Legal</a></li>
              <li><a href="#" className="hover:text-[#ccff00] transition-colors duration-200">Contact</a></li>
            </ul>
          </div>
          
          {/* Newsletter / Code Snippet */}
          <div className="lg:col-span-2">
             <div className="bg-[#000000]/30 border border-[#ffffeb]/10 rounded-xl p-4 font-mono-code text-xs text-[#ffffeb]/80">
                <div className="flex gap-1.5 mb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
                </div>
                <p className="mb-2"><span className="text-[#ccff00]">$</span> npm install nebula-cli</p>
                <p><span className="text-[#ccff00]">$</span> nebula deploy --gpu=h100</p>
             </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[#ffffeb]/10 gap-4">
          <p className="font-sans-body text-sm text-[#ffffeb]/40">
            © {new Date().getFullYear()} Nebula Cloud Inc. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-[#ffffeb]/40 hover:text-[#ccff00] transition-colors duration-300">
              <span className="sr-only">Twitter</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
              </svg>
            </a>
            <a href="#" className="text-[#ffffeb]/40 hover:text-[#ccff00] transition-colors duration-300">
              <span className="sr-only">GitHub</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="#" className="text-[#ffffeb]/40 hover:text-[#ccff00] transition-colors duration-300">
              <span className="sr-only">Discord</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037 13.46 13.46 0 00-.574 1.181 18.42 18.42 0 00-5.557 0 13.46 13.46 0 00-.574-1.181.074.074 0 00-.078-.037 19.78 19.78 0 00-4.885 1.515.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028 14.09 14.09 0 001.226-1.994.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Massive Background Text Effect */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none select-none opacity-[0.03]">
        <div className="whitespace-nowrap font-serif-heading text-[15vw] leading-none text-[#ffffeb] marquee-text">
          NEBULA CLOUD GPU NEBULA CLOUD GPU NEBULA CLOUD GPU
        </div>
      </div>
    </footer>
  );
}