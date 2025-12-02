import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Figtree, EB_Garamond, Space_Mono } from 'next/font/google';

// Font configurations
const figtree = Figtree({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600', '700'],
  variable: '--font-figtree'
});

const ebGaramond = EB_Garamond({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600', '700'],
  variable: '--font-garamond'
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono'
});

// Mock Data for Cloud GPU Context
const TESTIMONIALS = [
  {
    id: 1,
    quote: "The H100 clusters spin up faster than any other provider we've tested. It's not just raw compute; it's the orchestration layer that saves us hours.",
    author: "Dr. Elena R.",
    role: "Lead AI Researcher",
    company: "Neural Nexus",
    avatar: "https://placehold.co/100x100/333/a3e635?text=ER"
  },
  {
    id: 2,
    quote: "Finally, a GPU cloud that understands the needs of rendering pipelines. We cut our render times by 40% switching to their bare metal instances.",
    author: "Marcus Chen",
    role: "CTO",
    company: "Vortex Studios",
    avatar: "https://placehold.co/100x100/333/a3e635?text=MC"
  },
  {
    id: 3,
    quote: "Transparent pricing and zero hidden egress fees. For a startup training LLMs on a budget, this platform is the only viable option.",
    author: "Sarah Jenkins",
    role: "Founder",
    company: "OpenMind AI",
    avatar: "https://placehold.co/100x100/333/a3e635?text=SJ"
  },
  {
    id: 4,
    quote: "The API documentation is a work of art. Integrating their spot instances into our auto-scaling CI/CD pipeline took less than an afternoon.",
    author: "David Okonjo",
    role: "DevOps Lead",
    company: "ScaleUp Inc",
    avatar: "https://placehold.co/100x100/333/a3e635?text=DO"
  },
];

const CASE_STUDIES = [
  {
    id: 1,
    title: "Training LLaMA-3 on 512 H100s",
    category: "Large Language Models",
    image: "https://placehold.co/800x600/111/333?text=LLM+Training",
    stat: "40% Faster Convergence"
  },
  {
    id: 2,
    title: "Real-time Raytracing for Metaverse",
    category: "Graphics & Rendering",
    image: "https://placehold.co/800x600/111/333?text=Raytracing",
    stat: "<15ms Latency"
  }
];

export default function TestimonialsSection() {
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

    const currentRef = sectionRef.current;

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <section 
      className={`${figtree.variable} ${ebGaramond.variable} ${spaceMono.variable} w-full bg-[#ffffeb] py-12 md:py-24 px-4 md:px-10`}
    >
      {/* Main Dark Container */}
      <div 
        ref={sectionRef}
        className="relative w-full bg-[#1a1a1a] rounded-[2.5rem] md:rounded-[5rem] overflow-hidden py-20 md:py-32 px-6 md:px-16 text-[#ffffeb]"
      >
        {/* Background Accents */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-[#a3e635] opacity-[0.03] blur-[120px] rounded-full" />
          <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-[#f0d7ff] opacity-[0.03] blur-[100px] rounded-full" />
        </div>

        {/* Header Section */}
        <div className="relative z-10 flex flex-col items-center text-center mb-20 md:mb-32">
          <h2 className="font-serif text-5xl md:text-[5rem] leading-[0.9] tracking-tight mb-6">
            Powered by <span className="text-[#a3e635]">Compute</span>
          </h2>
          
          {/* Decorative SVG Line */}
          <div className="w-48 md:w-64 h-8 mb-8">
            <svg viewBox="0 0 200 20" className="w-full h-full overflow-visible">
              <path 
                d="M 0 10 Q 50 20 100 10 T 200 10" 
                fill="none" 
                stroke="#a3e635" 
                strokeWidth="3"
                strokeLinecap="round"
                className={`transition-all duration-[1.5s] ease-out ${isVisible ? 'opacity-100 stroke-dash-animate' : 'opacity-0'}`}
                style={{
                  strokeDasharray: 210,
                  strokeDashoffset: isVisible ? 0 : 210
                }}
              />
            </svg>
          </div>

          <p className="font-sans text-lg md:text-xl text-[#ffffeb]/70 max-w-2xl">
            Join thousands of developers and researchers scaling their AI infrastructure with our high-performance GPU cloud.
          </p>
        </div>

        {/* Infinite Marquee */}
        <div className="relative w-full mb-24 md:mb-32">
          {/* Gradient Masks */}
          <div className="absolute left-0 top-0 bottom-0 w-12 md:w-32 bg-linear-to-r from-[#1a1a1a] to-transparent z-20 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 md:w-32 bg-linear-to-l from-[#1a1a1a] to-transparent z-20 pointer-events-none" />

          <div className="flex overflow-hidden w-full group">
            <div className="flex gap-8 animate-marquee hover:[animation-play-state:paused]">
              {[...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS].map((item, idx) => (
                <div 
                  key={`${item.id}-${idx}`}
                  className="shrink-0 w-[20rem] md:w-[24rem] bg-[#262626] border border-[#ffffff1a] p-8 rounded-4xl flex flex-col justify-between transition-transform duration-300 hover:scale-[1.02] hover:border-[#a3e635]/50"
                >
                  <div className="mb-6">
                    <div className="flex gap-1 mb-4">
                      {[1,2,3,4,5].map(star => (
                        <svg key={star} className="w-4 h-4 text-[#a3e635]" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="font-sans text-lg leading-relaxed text-[#ffffeb]">&quot;{item.quote}&quot;</p>
                  </div>
                  <div className="flex items-center gap-4 pt-6 border-t border-[#ffffff1a]">
                    <Image 
                      src={item.avatar} 
                      alt={item.author} 
                      width={40}
                      height={40}
                      className="rounded-full grayscale opacity-80" 
                      unoptimized
                    />
                    <div>
                      <p className="font-sans font-semibold text-sm text-[#ffffeb]">{item.author}</p>
                      <p className="font-sans text-xs text-[#ffffeb]/50">{item.role}, {item.company}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {CASE_STUDIES.map((study) => (
            <div 
              key={study.id}
              className="group relative min-h-96 md:min-h-112 bg-[#262626] rounded-4xl overflow-hidden border border-[#ffffff1a] transition-all duration-500 hover:border-[#a3e635]"
            >
              {/* Image Background with Overlay */}
              <div className="absolute inset-0">
                <Image 
                  src={study.image} 
                  alt={study.title} 
                  fill
                  className="object-cover opacity-40 transition-transform duration-700 group-hover:scale-105"
                  unoptimized
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#1a1a1a] via-[#1a1a1a]/60 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-between">
                <div className="flex justify-between items-start z-10">
                  <span className="inline-block px-4 py-1.5 rounded-full bg-[#a3e635]/10 border border-[#a3e635]/30 text-[#a3e635] text-xs font-semibold uppercase tracking-wider font-sans">
                    {study.category}
                  </span>
                  
                  {/* Arrow Icon Button */}
                  <div className="w-12 h-12 rounded-full bg-[#ffffeb] flex items-center justify-center text-[#1a1a1a] transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </div>
                </div>

                <div className="z-10">
                  <div className="mb-4">
                    <span className="font-mono text-[#a3e635] text-sm mb-2 block">{study.stat}</span>
                    <h3 className="font-serif text-3xl md:text-4xl leading-tight text-[#ffffeb] group-hover:text-[#a3e635] transition-colors duration-300">
                      {study.title}
                    </h3>
                  </div>
                  <p className="font-sans text-[#ffffeb]/70 text-sm md:text-base border-l-2 border-[#a3e635] pl-4">
                    Read the full technical case study
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Hint */}
        <div className="mt-20 text-center">
          <button className="inline-flex items-center gap-2 text-[#ffffeb] hover:text-[#a3e635] transition-colors duration-300 font-sans font-medium text-lg group">
            View all customer stories
            <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>

      {/* Styles for Animations */}
      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 60s linear infinite;
        }
        .font-serif {
          font-family: var(--font-garamond), serif;
        }
        .font-sans {
          font-family: var(--font-figtree), sans-serif;
        }
        .font-mono {
          font-family: var(--font-mono), monospace;
        }
      `}</style>
    </section>
  );
}