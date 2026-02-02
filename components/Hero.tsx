
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20" aria-labelledby="hero-title">
      {/* Organic Blobs */}
      <div className="blob w-[500px] h-[500px] bg-[#CA8A04] -top-20 -left-20" aria-hidden="true"></div>
      <div className="blob w-[400px] h-[400px] bg-[#1C1917] bottom-0 -right-20" aria-hidden="true"></div>

      {/* Background with subtle overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1520437358207-323b43b50729?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury aviation background showing a global reach"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAFAF9] via-[#FAFAF9]/90 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white border border-[#E7E5E4] text-[#292524] text-[10px] font-bold tracking-[0.2em] uppercase mb-8 shadow-sm">
            <span className="flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-[#CA8A04] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#CA8A04]"></span>
            </span>
            Accelerate Your Enrollment Pipeline
          </div>
          
          <h1 id="hero-title" className="text-6xl md:text-8xl font-heading font-black text-[#1C1917] leading-[0.95] mb-8">
            Fill Every <br/> 
            <span className="text-transparent bg-clip-text gold-gradient">Cockpit.</span> 
            <br/> Expand Globally.
          </h1>
          
          <p className="text-xl text-[#78716C] mb-10 leading-relaxed max-w-lg">
            The CRM built for flight school sales reps. Streamline local applications and automate the complex world of international student recruitment.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5">
            <button className="gold-gradient text-white px-10 py-5 rounded-sm font-bold text-sm tracking-widest uppercase btn-luxury">
              Start Scaling Today
            </button>
            <a href="#pipeline" className="glass text-[#1C1917] px-10 py-5 rounded-sm font-bold text-sm tracking-widest uppercase btn-luxury flex items-center justify-center gap-3 focus:ring-2 focus:ring-[#CA8A04]">
              View Sales Tools
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
          
          <div className="mt-16 flex items-center gap-10">
            <div className="h-px w-12 bg-[#CA8A04]" aria-hidden="true"></div>
            <div className="flex items-center gap-4">
              <p className="text-[11px] font-bold text-[#accent] uppercase tracking-[0.15em]">Global Partners</p>
              <div className="flex gap-6 opacity-40 grayscale contrast-125" aria-hidden="true">
                 <div className="w-20 h-4 bg-black/20 rounded-full"></div>
                 <div className="w-16 h-4 bg-black/20 rounded-full"></div>
                 <div className="w-24 h-4 bg-black/20 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="hidden lg:block relative" aria-hidden="true">
          <div className="relative group">
            <div className="relative p-2 glass rounded-2xl shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] overflow-hidden transition-transform duration-700 group-hover:scale-[1.01]">
              <img 
                src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1200" 
                className="rounded-xl"
                alt="SkyHighCRM dashboard showing international student pipelines and conversion rates"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#CA8A04]/5 to-transparent pointer-events-none"></div>
            </div>
            
            <div className="absolute -bottom-10 -left-10 glass p-6 rounded-xl shadow-2xl animate-bounce-subtle">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#CA8A04] flex items-center justify-center text-white">
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-[#78716C] tracking-tighter">Conversion Growth</p>
                  <p className="text-2xl font-black text-[#1C1917]">+32%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
