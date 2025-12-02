import React, { useEffect, useRef, useState } from 'react';
import { EB_Garamond, Figtree, Space_Mono } from 'next/font/google';

// --- Fonts Configuration ---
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
  variable: '--font-space-mono',
});

// --- Icons ---
const IconScale = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#ccff00]">
    <path d="M21 21H3V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M19 9L14 14L10 10L7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M19 9H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M19 9V13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconSpeed = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#ccff00]">
    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconUnlock = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#ccff00]">
    <path d="M19 11H5C3.89543 11 3 11.8954 3 13V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V13C21 11.8954 20.1046 11 19 11Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M7 11V7C7 5.67392 7.52678 4.40215 8.46447 3.46447C9.40215 2.52678 10.6739 2 12 2C13.3261 2 14.5979 2.52678 15.5355 3.46447C16.4732 4.40215 17 5.67392 17 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconTerminal = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#ccff00]">
    <path d="M4 17L10 11L4 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 19H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// --- Types ---
interface FeatureItem {
  id: number;
  title: string;
  description: string;
  icon: React.FC;
}

const features: FeatureItem[] = [
  {
    id: 1,
    title: "Elastic Scaling",
    description: "Spin up 100x H100 GPUs in seconds. Our orchestration layer handles the complexity so you can focus on training.",
    icon: IconScale,
  },
  {
    id: 2,
    title: "Pay-per-Second",
    description: "No monthly lock-ins or idle costs. Billing is calculated to the millisecond, ensuring you only pay for compute you actually use.",
    icon: IconSpeed,
  },
  {
    id: 3,
    title: "No Vendor Lock-in",
    description: "Open standard containers. Move your models freely between our cloud and your private infrastructure without refactoring.",
    icon: IconUnlock,
  },
  {
    id: 4,
    title: "Pre-configured ML",
    description: "Jupyter, PyTorch, and TensorFlow ready environments. Skip the DevOps hell and start coding immediately.",
    icon: IconTerminal,
  },
];

// --- Component ---
export default function FlexibilitySection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Capture the current ref value to a variable to use in cleanup
    const currentSection = sectionRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${ebGaramond.variable} ${figtree.variable} ${spaceMono.variable} relative w-full bg-[#1a1a1a] text-[#ffffeb] overflow-hidden`}
      style={{
        padding: '5rem 1.5rem 7.5rem', // Desktop padding from guide
        borderTopLeftRadius: '5rem',   // Large radius from guide
        borderTopRightRadius: '5rem',
      }}
    >
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-[#ccff00] blur-[150px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#034f46] blur-[120px]" />
      </div>

      <div className="max-w-[1440px] mx-auto relative z-10">
        {/* Section Header */}
        <div 
          className={`mb-20 transition-all duration-1000 ease-out transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#ccff00]/30 bg-[#ccff00]/10 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#ccff00] animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-wider text-[#ccff00]">Infrastructure</span>
          </div>
          
          <h2 className="font-serif text-5xl md:text-7xl lg:text-[4rem] leading-[0.95] tracking-tight text-[#ffffeb]">
            Flexibility <span className="italic text-[#ccff00]">Guarantee</span>
          </h2>
          <p className="mt-6 max-w-2xl font-sans text-xl text-[#ffffeb]/70 leading-relaxed">
            Stop paying for idle GPUs. Our fractionalized cloud infrastructure adapts to your workload in real-time.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-12.5">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className={`group flex flex-col gap-6 transition-all duration-700 ease-out`}
              style={{
                transitionDelay: `${index * 150}ms`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
              }}
            >
              {/* Icon Container */}
              <div className="relative w-30 h-30 flex items-center justify-center">
                <div className="absolute inset-0 bg-[#ccff00]/5 rounded-3xl rotate-3 group-hover:rotate-6 transition-transform duration-500 border border-[#ccff00]/10" />
                <div className="absolute inset-0 bg-[#1a1a1a] rounded-3xl -rotate-3 group-hover:-rotate-6 transition-transform duration-500 border border-[#ffffff]/10 group-hover:border-[#ccff00]/50" />
                <div className="relative w-12 h-12 z-10 transform group-hover:scale-110 transition-transform duration-300">
                  <feature.icon />
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col gap-3">
                <h3 className="font-serif text-3xl text-[#ffffeb] group-hover:text-[#ccff00] transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="font-sans text-base text-[#ffffeb]/60 leading-relaxed border-l-2 border-[#ccff00]/20 pl-4 group-hover:border-[#ccff00] transition-colors duration-300">
                  {feature.description}
                </p>
              </div>

              {/* Interactive Element */}
              <div className="mt-auto pt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-2.5 group-hover:translate-x-0">
                <span className="font-mono text-xs text-[#ccff00] flex items-center gap-2">
                  Learn more 
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 6H11" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M6 1L11 6L6 11" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CSS for specific font overrides if Tailwind config isn't global */}
      <style jsx global>{`
        .font-serif { font-family: var(--font-eb-garamond), serif; }
        .font-sans { font-family: var(--font-figtree), sans-serif; }
        .font-mono { font-family: var(--font-space-mono), monospace; }
      `}</style>
    </section>
  );
}