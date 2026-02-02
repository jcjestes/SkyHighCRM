
import React from 'react';
import { FEATURES } from '../constants';

const Features: React.FC = () => {
  return (
    <section id="fleet" className="py-32 bg-white relative overflow-hidden" aria-labelledby="features-heading">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
          <div className="max-w-2xl">
            <h2 id="features-heading" className="text-[#CA8A04] text-xs font-bold tracking-[0.3em] uppercase mb-6 flex items-center gap-4">
              <span className="h-px w-8 bg-[#CA8A04]" aria-hidden="true"></span>
              Operational Excellence
            </h2>
            <h3 className="text-4xl md:text-5xl font-heading font-black text-[#1C1917] mb-0 leading-tight">
              Command Your Academy With Absolute Certainty.
            </h3>
          </div>
          <p className="text-[#78716C] text-lg max-w-sm border-l border-[#E7E5E4] pl-8">
            We've engineered the interface around the pilot's intuition—direct, responsive, and always high-contrast.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {FEATURES.map((feature, idx) => (
            <div 
              key={idx} 
              className="p-10 rounded-2xl border border-[#F5F5F4] bg-[#FAFAF9] transition-all duration-300 group hover:shadow-[0_20px_50px_-12px_rgba(202,138,4,0.1)] border-beam relative flex flex-col"
            >
              <div className="w-14 h-14 bg-[#1C1917] text-[#CA8A04] rounded-sm flex items-center justify-center mb-8 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-lg" aria-hidden="true">
                {feature.icon}
              </div>
              <h4 className="text-2xl font-bold text-[#1C1917] mb-5 tracking-tight">{feature.title}</h4>
              <p className="text-[#78716C] leading-relaxed text-sm flex-grow">
                {feature.description}
              </p>
              
              <div className="mt-10 pt-8 border-t border-[#E7E5E4] flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                 <a href={`#${feature.title.toLowerCase().replace(/\s+/g, '-')}`} className="text-[10px] font-bold uppercase tracking-widest text-[#CA8A04] hover:underline focus:outline-none focus:ring-2 focus:ring-[#CA8A04] rounded">
                   Explore {feature.title}
                 </a>
                 <svg className="w-4 h-4 text-[#CA8A04]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                 </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
