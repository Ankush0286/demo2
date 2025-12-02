import React from 'react';

export default function FeatureGridCardsSection() {
  return (
    <section className="relative w-full bg-[#ffffeb] text-[#1a1a1a] py-32 px-5 md:px-10 overflow-hidden font-sans selection:bg-[#ccff00] selection:text-[#1a1a1a]">
      {/* Font Imports & Custom Styles */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Eb+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Figtree:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300&family=Monaspace+Neon:wght@400&display=swap');
        
        .font-serif { font-family: 'Eb Garamond', serif; }
        .font-sans { font-family: 'Figtree', sans-serif; }
        .font-mono { font-family: 'Monaspace Neon', monospace; }
        
        .card-hover-effect {
          transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
        }
        .card-hover-effect:hover {
          transform: translateY(-8px);
          box-shadow: 8px 8px 0px #1a1a1a;
          border-color: #1a1a1a;
        }
        .card-hover-effect:hover .icon-container {
          background-color: #ccff00;
          transform: scale(1.1) rotate(-3deg);
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }
      `}} />

      <div className="max-w-360 mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-20 animate-fade-in">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1a1a1a]/20 bg-[#ccff00] text-xs font-bold uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-[#1a1a1a] animate-pulse"></span>
              System Status: Operational
            </div>
            <h2 className="font-serif text-6xl md:text-[5rem] leading-[0.9] tracking-tight font-medium text-[#1a1a1a]">
              The Infrastructure <br />
              <span className="italic text-[#1a1a1a]/80">for Intelligence.</span>
            </h2>
          </div>
          <div className="max-w-md mb-2">
            <p className="font-sans text-xl leading-relaxed text-[#1a1a1a]/80">
              Rent massive GPU compute on demand. From H100 clusters to single RTX 4090s, deploy your models in seconds with our pre-configured ML stack.
            </p>
            <button className="mt-6 group flex items-center gap-2 border-b-2 border-[#1a1a1a] pb-1 text-lg font-semibold hover:text-[#034f46] transition-colors">
              View Pricing
              <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
            </button>
          </div>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          
          {/* Card 1: Large Feature (Span 7) */}
          <div className="lg:col-span-7 group card-hover-effect relative flex flex-col justify-between rounded-[2.5rem] border-2 border-[#1a1a1a]/10 bg-white overflow-hidden min-h-[500px]">
            <div className="p-10 md:p-12 z-10">
              <div className="icon-container w-16 h-16 rounded-2xl bg-[#f0d7ff] border-2 border-[#1a1a1a] flex items-center justify-center mb-8 transition-all duration-300">
                <svg className="w-8 h-8 text-[#1a1a1a]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
              </div>
              <h3 className="font-serif text-4xl font-medium mb-4">Bare Metal Performance</h3>
              <p className="font-sans text-lg text-[#1a1a1a]/70 max-w-md">
                No virtualization overhead. Get direct access to hardware for maximum training throughput and lowest latency inference.
              </p>
            </div>
            <div className="relative h-64 w-full mt-auto border-t-2 border-[#1a1a1a] bg-[#1a1a1a] overflow-hidden">
               {/* Abstract UI Representation */}
               <div className="absolute inset-0 p-6 font-mono text-xs text-[#ccff00] opacity-80">
                  <div className="flex justify-between border-b border-[#ccff00]/30 pb-2 mb-4">
                    <span>ROOT@GPU-CLUSTER-01:~#</span>
                    <span>UPTIME: 99.99%</span>
                  </div>
                  <div className="space-y-2">
                    <p><span className="text-white">{'>'}</span> nvidia-smi</p>
                    <div className="grid grid-cols-4 gap-4 text-[#ffffeb]/70 mt-4">
                      <div className="border border-[#ccff00]/30 p-2 rounded">
                        <div className="text-[10px] uppercase text-[#ccff00]">GPU 0</div>
                        <div className="text-white font-bold">H100 80GB</div>
                        <div className="w-full bg-[#333] h-1 mt-2 rounded-full overflow-hidden"><div className="bg-[#ccff00] w-[92%] h-full"></div></div>
                      </div>
                      <div className="border border-[#ccff00]/30 p-2 rounded">
                        <div className="text-[10px] uppercase text-[#ccff00]">GPU 1</div>
                        <div className="text-white font-bold">H100 80GB</div>
                        <div className="w-full bg-[#333] h-1 mt-2 rounded-full overflow-hidden"><div className="bg-[#ccff00] w-[88%] h-full"></div></div>
                      </div>
                      <div className="border border-[#ccff00]/30 p-2 rounded hidden md:block">
                        <div className="text-[10px] uppercase text-[#ccff00]">GPU 2</div>
                        <div className="text-white font-bold">H100 80GB</div>
                        <div className="w-full bg-[#333] h-1 mt-2 rounded-full overflow-hidden"><div className="bg-[#ccff00] w-[45%] h-full"></div></div>
                      </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>

          {/* Card 2: Vertical Feature (Span 5) */}
          <div className="lg:col-span-5 group card-hover-effect relative flex flex-col rounded-[2.5rem] border-2 border-[#1a1a1a]/10 bg-[#f0d7ff] overflow-hidden min-h-[500px]">
            <div className="p-10 md:p-12">
              <div className="icon-container w-16 h-16 rounded-2xl bg-white border-2 border-[#1a1a1a] flex items-center justify-center mb-8 transition-all duration-300">
                <svg className="w-8 h-8 text-[#1a1a1a]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              </div>
              <h3 className="font-serif text-4xl font-medium mb-4">Instant Deploy</h3>
              <p className="font-sans text-lg text-[#1a1a1a]/70">
                Spin up JupyterLab, VS Code, or SSH instances in under 15 seconds. Pre-loaded with PyTorch, TensorFlow, and CUDA.
              </p>
            </div>
            <div className="mt-auto relative h-48 w-full flex items-end justify-center">
               <div className="w-[80%] h-[90%] bg-white border-t-2 border-x-2 border-[#1a1a1a] rounded-t-2xl p-4 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex gap-2 mb-3">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 w-3/4 bg-gray-200 rounded-full"></div>
                    <div className="h-2 w-1/2 bg-gray-200 rounded-full"></div>
                    <div className="h-8 w-full bg-[#ccff00]/20 rounded mt-4 border border-[#ccff00] flex items-center justify-center text-xs font-mono font-bold text-[#034f46]">
                      Deployment Complete (1.2s)
                    </div>
                  </div>
               </div>
            </div>
          </div>

          {/* Card 3: Medium Feature (Span 5) */}
          <div className="lg:col-span-5 group card-hover-effect relative flex flex-col rounded-[2.5rem] border-2 border-[#1a1a1a]/10 bg-[#1a1a1a] text-[#ffffeb] overflow-hidden min-h-[400px]">
            <div className="p-10 md:p-12">
              <div className="icon-container w-16 h-16 rounded-2xl bg-[#333] border-2 border-[#ffffeb]/20 flex items-center justify-center mb-8 transition-all duration-300">
                <svg className="w-8 h-8 text-[#ccff00]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
              </div>
              <h3 className="font-serif text-3xl font-medium mb-4 text-[#ffffeb]">SOC2 Compliant</h3>
              <p className="font-sans text-lg text-[#ffffeb]/60">
                Enterprise-grade security with end-to-end encryption, VPC peering, and ISO 27001 certification.
              </p>
            </div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-linear-to-tl from-[#ccff00] to-transparent opacity-20 rounded-tl-full"></div>
          </div>

          {/* Card 4: Medium Feature (Span 7) */}
          <div className="lg:col-span-7 group card-hover-effect relative flex flex-col md:flex-row items-center rounded-[2.5rem] border-2 border-[#1a1a1a]/10 bg-white overflow-hidden min-h-[400px]">
            <div className="p-10 md:p-12 flex-1">
              <div className="icon-container w-16 h-16 rounded-2xl bg-[#ccff00] border-2 border-[#1a1a1a] flex items-center justify-center mb-8 transition-all duration-300">
                <svg className="w-8 h-8 text-[#1a1a1a]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <h3 className="font-serif text-3xl font-medium mb-4">Per-Second Billing</h3>
              <p className="font-sans text-lg text-[#1a1a1a]/70">
                Stop paying for idle time. Our granular billing ensures you only pay for the compute you actually use, down to the second.
              </p>
            </div>
            <div className="w-full md:w-1/2 h-64 md:h-full bg-[#f9f9f9] border-l-0 md:border-l-2 border-t-2 md:border-t-0 border-[#1a1a1a] flex items-center justify-center relative overflow-hidden">
                {/* Decorative Grid */}
                <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#1a1a1a 1px, transparent 1px)', backgroundSize: '20px 20px', opacity: 0.1 }}></div>
                
                <div className="relative z-10 bg-white border-2 border-[#1a1a1a] rounded-xl p-6 shadow-[4px_4px_0px_#1a1a1a] transform rotate-2 group-hover:rotate-0 transition-transform duration-300">
                    <div className="text-sm text-[#1a1a1a]/60 mb-1">Total Cost</div>
                    <div className="text-4xl font-mono font-bold text-[#1a1a1a]">$4.32</div>
                    <div className="text-xs text-[#034f46] font-bold mt-2 flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-[#ccff00] border border-[#1a1a1a]"></span>
                        Active Session
                    </div>
                </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}