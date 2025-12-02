import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronDown, Globe, Zap, Terminal, Command, ShieldCheck } from 'lucide-react';

export default function HeroSection() {
  const [selectedGpu, setSelectedGpu] = useState('NVIDIA H100');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const gpuOptions = [
    { name: 'NVIDIA H100', price: '$2.85/hr', vram: '80GB' },
    { name: 'NVIDIA A100', price: '$1.65/hr', vram: '80GB' },
    { name: 'RTX 4090', price: '$0.45/hr', vram: '24GB' },
  ];

  const currentGpu = gpuOptions.find(g => g.name === selectedGpu) || gpuOptions[0];

  return (
    <div className="relative min-h-screen w-full bg-[#ffffeb] text-[#1a1a1a] overflow-hidden selection:bg-[#ccff00] selection:text-[#1a1a1a]">
      {/* Font Injection for Standalone Usage */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Eb+Garamond:ital,wght@0,400..800;1,400..800&family=Figtree:ital,wght@0,300..900;1,300..900&family=Space+Mono:ital,wght@0,400;0,700;1,400;1,700&display=swap');
        
        .font-serif-display { font-family: 'Eb Garamond', serif; }
        .font-sans-ui { font-family: 'Figtree', sans-serif; }
        .font-mono-code { font-family: 'Space Mono', monospace; }
        
        @keyframes draw {
          to { stroke-dashoffset: 0; }
        }
        
        .animate-draw {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: draw 2s ease-out forwards;
        }

        .fade-in-up {
          opacity: 0;
          transform: translateY(20px);
          animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }

        @keyframes fadeInUp {
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />

      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-6 md:px-8 lg:px-10 bg-[#ffffeb]/80 backdrop-blur-md border-b border-[#1a1a1a]/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#1a1a1a] rounded-lg flex items-center justify-center text-[#ccff00]">
            <Zap size={18} fill="currentColor" />
          </div>
          <span className="font-sans-ui font-bold text-xl tracking-tight">TensorFlow</span>
        </div>

        <div className="hidden md:flex items-center gap-8 font-sans-ui font-medium text-[15px]">
          <a href="#" className="hover:text-[#1a1a1a]/70 transition-colors">Pricing</a>
          <a href="#" className="hover:text-[#1a1a1a]/70 transition-colors">Marketplace</a>
          <a href="#" className="hover:text-[#1a1a1a]/70 transition-colors">Docs</a>
          <a href="#" className="hover:text-[#1a1a1a]/70 transition-colors">Enterprise</a>
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden sm:inline-block font-sans-ui font-semibold px-5 py-2.5 rounded-xl border-2 border-[#1a1a1a]/10 hover:border-[#1a1a1a] transition-all text-sm">
            Log in
          </button>
          <button className="font-sans-ui font-bold px-6 py-2.5 rounded-xl bg-[#ccff00] text-[#1a1a1a] border-2 border-[#1a1a1a]/10 hover:scale-95 transition-transform text-sm shadow-[0_4px_0_0_rgba(26,26,26,0.1)]">
            Deploy Node
          </button>
        </div>
      </nav>

      {/* Hero Content */}
      <main className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-5 md:px-10 flex flex-col items-center justify-center w-full max-w-[1440px] mx-auto">
        
        {/* Badge */}
        <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1a1a1a]/5 border border-[#1a1a1a]/10 mb-8 ${mounted ? 'fade-in-up' : 'opacity-0'}`}>
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ccff00] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#9dbf16]"></span>
          </span>
          <span className="font-sans-ui text-sm font-medium tracking-wide uppercase text-[#1a1a1a]/80">H100 Clusters Available Now</span>
        </div>

        {/* H1 Headline */}
        <h1 className={`font-serif-display text-6xl md:text-8xl lg:text-[7.5rem] leading-[0.9] md:leading-[0.85] tracking-tight text-center max-w-5xl mb-8 text-[#1a1a1a] ${mounted ? 'fade-in-up delay-100' : 'opacity-0'}`}>
          Infinite compute. <br />
          <span className="italic text-[#1a1a1a]/90">Instant access.</span>
        </h1>

        {/* Description */}
        <p className={`font-sans-ui text-lg md:text-xl text-center max-w-2xl text-[#1a1a1a]/70 mb-12 leading-relaxed ${mounted ? 'fade-in-up delay-200' : 'opacity-0'}`}>
          Rent high-performance GPUs for AI training, fine-tuning, and rendering. 
          Deploy in seconds with pre-configured environments.
        </p>

        {/* Interactive Selector & CTA */}
        <div className={`w-full max-w-4xl mx-auto ${mounted ? 'fade-in-up delay-300' : 'opacity-0'}`}>
          <div className="bg-white rounded-[2.5rem] p-3 border-2 border-[#1a1a1a]/5 shadow-xl shadow-[#1a1a1a]/5 flex flex-col md:flex-row items-center gap-3">
            
            {/* Dropdown */}
            <div className="relative w-full md:w-auto min-w-60 z-20">
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full flex items-center justify-between bg-[#f5f5f0] hover:bg-[#ebebe6] px-6 py-4 rounded-3xl transition-colors border border-transparent focus:border-[#1a1a1a]/20 outline-none"
              >
                <div className="flex flex-col items-start text-left">
                  <span className="text-xs font-sans-ui font-bold text-[#1a1a1a]/40 uppercase tracking-wider">Select GPU</span>
                  <span className="text-lg font-sans-ui font-bold text-[#1a1a1a]">{selectedGpu}</span>
                </div>
                <ChevronDown className={`w-5 h-5 text-[#1a1a1a] transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isDropdownOpen && (
                <div className="absolute top-full left-0 w-full mt-2 bg-white border-2 border-[#1a1a1a]/5 rounded-2xl shadow-lg overflow-hidden py-2">
                  {gpuOptions.map((opt) => (
                    <button
                      key={opt.name}
                      onClick={() => { setSelectedGpu(opt.name); setIsDropdownOpen(false); }}
                      className="w-full px-6 py-3 text-left hover:bg-[#ccff00]/20 flex justify-between items-center group transition-colors"
                    >
                      <span className="font-sans-ui font-medium text-[#1a1a1a]">{opt.name}</span>
                      <span className="font-mono-code text-sm text-[#1a1a1a]/60 group-hover:text-[#1a1a1a]">{opt.price}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Specs Display */}
            <div className="hidden md:flex flex-1 items-center justify-around px-4">
              <div className="flex flex-col">
                <span className="text-xs font-sans-ui font-bold text-[#1a1a1a]/40 uppercase tracking-wider">VRAM</span>
                <span className="font-mono-code font-medium text-[#1a1a1a]">{currentGpu.vram}</span>
              </div>
              <div className="w-px h-8 bg-[#1a1a1a]/10"></div>
              <div className="flex flex-col">
                <span className="text-xs font-sans-ui font-bold text-[#1a1a1a]/40 uppercase tracking-wider">Est. Cost</span>
                <span className="font-mono-code font-medium text-[#1a1a1a]">{currentGpu.price}</span>
              </div>
            </div>

            {/* Primary CTA */}
            <button className="w-full md:w-auto whitespace-nowrap bg-[#ccff00] hover:bg-[#b3e600] text-[#1a1a1a] font-sans-ui font-bold text-lg px-8 py-4 rounded-3xl border-2 border-[#1a1a1a]/10 transition-all hover:scale-[0.98] flex items-center justify-center gap-2 shadow-[0_4px_0_0_rgba(26,26,26,0.1)]">
              Deploy Cluster <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Feature Cards / Metrics */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 mt-16 w-full max-w-5xl ${mounted ? 'fade-in-up delay-300' : 'opacity-0'}`}>
          
          {/* Card 1 */}
          <div className="group bg-[#1a1a1a] rounded-4xl p-6 text-[#ffffeb] flex flex-col justify-between min-h-[180px] relative overflow-hidden transition-transform hover:-translate-y-1">
            <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-40 transition-opacity">
              <Terminal size={64} />
            </div>
            <div className="relative z-10">
              <div className="w-10 h-10 rounded-full bg-[#333] flex items-center justify-center mb-4 border border-[#ffffeb]/20">
                <Command size={20} className="text-[#ccff00]" />
              </div>
              <h3 className="font-sans-ui font-bold text-xl mb-1">Jupyter Ready</h3>
              <p className="font-sans-ui text-[#ffffeb]/60 text-sm">Pre-installed ML environments.</p>
            </div>
            <div className="mt-4 font-mono-code text-xs text-[#ccff00]">
              &gt; pip install torch
            </div>
          </div>

          {/* Card 2 */}
          <div className="group bg-[#ffffeb] border-2 border-[#1a1a1a]/10 rounded-4xl p-6 text-[#1a1a1a] flex flex-col justify-between min-h-[180px] relative overflow-hidden transition-transform hover:-translate-y-1">
             <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-[#ccff00]/20 rounded-full blur-2xl group-hover:bg-[#ccff00]/40 transition-colors"></div>
             <div className="relative z-10">
              <div className="w-10 h-10 rounded-full bg-[#f0f0eb] flex items-center justify-center mb-4 border border-[#1a1a1a]/10">
                <Globe size={20} className="text-[#1a1a1a]" />
              </div>
              <h3 className="font-sans-ui font-bold text-xl mb-1">Global Edge</h3>
              <p className="font-sans-ui text-[#1a1a1a]/60 text-sm">Low latency across 12 regions.</p>
            </div>
            <div className="mt-4 flex items-center gap-2">
               <span className="h-2 w-2 rounded-full bg-[#ccff00] border border-[#1a1a1a]/20"></span>
               <span className="font-mono-code text-xs font-bold">US-EAST-1 ACTIVE</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group bg-[#ffffeb] border-2 border-[#1a1a1a]/10 rounded-4xl p-6 text-[#1a1a1a] flex flex-col justify-between min-h-[180px] relative overflow-hidden transition-transform hover:-translate-y-1">
            <div className="relative z-10">
              <div className="w-10 h-10 rounded-full bg-[#f0f0eb] flex items-center justify-center mb-4 border border-[#1a1a1a]/10">
                <ShieldCheck size={20} className="text-[#1a1a1a]" />
              </div>
              <h3 className="font-sans-ui font-bold text-xl mb-1">SOC2 Compliant</h3>
              <p className="font-sans-ui text-[#1a1a1a]/60 text-sm">Enterprise grade security.</p>
            </div>
            <div className="mt-4 w-full bg-[#1a1a1a]/5 rounded-full h-1.5 overflow-hidden">
              <div className="bg-[#1a1a1a] h-full w-[99%]"></div>
            </div>
            <div className="text-right mt-1 font-mono-code text-[10px] font-bold text-[#1a1a1a]/40">99.99% UPTIME</div>
          </div>

        </div>
      </main>

      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
        {/* Grid Pattern */}
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(#1a1a1a 1px, transparent 1px)', 
          backgroundSize: '40px 40px', 
          opacity: 0.05 
        }}></div>
        
        {/* Gradient Blobs */}
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#ccff00] rounded-full mix-blend-multiply filter blur-[120px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#f0d7ff] rounded-full mix-blend-multiply filter blur-[120px] opacity-30"></div>
      </div>

      {/* Code Overlay (Visual Interest) */}
      <div className="hidden xl:block absolute top-1/2 right-10 -translate-y-1/2 w-64 bg-[#1a1a1a] rounded-xl p-4 shadow-2xl border border-[#ccff00]/20 opacity-80 rotate-6 hover:rotate-0 transition-transform duration-500">
        <div className="flex gap-1.5 mb-3">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
        </div>
        <div className="font-mono-code text-[10px] text-[#ffffeb]/80 leading-relaxed">
          <span className="text-[#ccff00]">import</span> torch<br/>
          <span className="text-[#ccff00]">import</span> tensorflow <span className="text-[#ccff00]">as</span> tf<br/>
          <br/>
          device = <span className="text-green-300">&quot;cuda:0&quot;</span><br/>
          <span className="text-[#666]"># Initializing H100</span><br/>
          model.to(device)<br/>
          <br/>
          <span className="text-[#ccff00]">print</span>(<span className="text-green-300">&quot;Ready.&quot;</span>)
        </div>
      </div>

    </div>
  );
}