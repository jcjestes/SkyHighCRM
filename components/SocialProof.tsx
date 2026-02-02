
import React, { useState } from 'react';
import { TESTIMONIALS } from '../constants';

const SocialProof: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="py-32 bg-[#1C1917] text-white relative overflow-hidden" aria-labelledby="testimonials-heading">
      {/* Dynamic Grid Background Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #CA8A04 1px, transparent 1px)', backgroundSize: '40px 40px' }} aria-hidden="true"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-5">
            <h2 id="testimonials-heading" className="text-[#CA8A04] text-xs font-bold tracking-[0.4em] uppercase mb-8 flex items-center gap-4">
              <span className="h-px w-8 bg-[#CA8A04]" aria-hidden="true"></span>
              Global Standards
            </h2>
            <h3 className="text-5xl md:text-6xl font-heading font-black mb-10 leading-[1.1] tracking-tighter">
              Validated by <br/> 
              <span className="text-gray-400">Industry Leaders.</span>
            </h3>
            
            <div className="flex items-center gap-8 mt-12">
               <div className="flex gap-4" role="group" aria-label="Testimonial navigation">
                <button 
                  onClick={() => setActive((prev) => (prev > 0 ? prev - 1 : TESTIMONIALS.length - 1))}
                  className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#CA8A04] hover:border-[#CA8A04] transition-all duration-300 group btn-luxury focus:ring-2 focus:ring-[#CA8A04]"
                  aria-label="View previous testimonial"
                >
                  <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button 
                  onClick={() => setActive((prev) => (prev < TESTIMONIALS.length - 1 ? prev + 1 : 0))}
                  className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#CA8A04] hover:border-[#CA8A04] transition-all duration-300 group btn-luxury focus:ring-2 focus:ring-[#CA8A04]"
                  aria-label="View next testimonial"
                >
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
              <div className="h-px flex-1 bg-white/10" aria-hidden="true"></div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative p-12 glass bg-white/[0.03] border-white/10 rounded-2xl overflow-hidden group min-h-[400px] flex flex-col justify-center">
              {/* Refined quote mark */}
              <div className="absolute top-8 right-12 text-[#CA8A04] opacity-20 pointer-events-none" aria-hidden="true">
                 <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor">
                   <path d="M14.017 21L14.017 18C14.017 15.238 16.255 13 19 13L19 11C15.134 11 12 14.134 12 18L12 21L14.017 21ZM5.017 21L5.017 18C5.017 15.238 7.255 13 10 13L10 11C6.134 11 3 14.134 3 18L3 21L5.017 21Z" />
                 </svg>
              </div>

              <div key={active} className="animate-in fade-in slide-in-from-bottom-4 duration-700" role="group" aria-roledescription="testimonial">
                <p className="text-2xl md:text-3xl font-heading leading-relaxed text-gray-100 mb-12">
                  "{TESTIMONIALS[active].content}"
                </p>
                
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <img 
                      src={TESTIMONIALS[active].avatar} 
                      className="w-16 h-16 rounded-sm border-2 border-[#CA8A04] object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      alt={`Portrait of ${TESTIMONIALS[active].name}`}
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-white tracking-tight">{TESTIMONIALS[active].name}</h4>
                    <p className="text-[#CA8A04] text-[11px] font-bold uppercase tracking-[0.2em] mt-1">{TESTIMONIALS[active].role}</p>
                    <p className="text-gray-500 text-xs mt-1">{TESTIMONIALS[active].academy}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
