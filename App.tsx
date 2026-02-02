
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import SocialProof from './components/SocialProof';
import MarketingStudio from './components/MarketingStudio';
import AIAssistant from './components/AIAssistant';
import Footer from './components/Footer';

const App: React.FC = () => {
  // Simple scroll reveal logic
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
    
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAF9] selection:bg-[#CA8A04]/30">
      <Navbar />
      
      <main>
        <Hero />
        
        <div className="scroll-reveal">
          <Features />
        </div>
        
        <div className="scroll-reveal">
          <MarketingStudio />
        </div>
        
        <div className="scroll-reveal">
          <SocialProof />
        </div>
        
        <div className="scroll-reveal">
          <AIAssistant />
        </div>

        {/* Final CTA Section */}
        <section className="py-24 bg-[#FAFAF9] relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="bg-[#1C1917] p-16 rounded-3xl relative overflow-hidden flex flex-col items-center text-center">
              {/* Background flight path */}
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <svg width="100%" height="100%" viewBox="0 0 800 400" fill="none">
                  <path d="M-100 200 Q400 0 900 200" stroke="#CA8A04" strokeWidth="40" strokeOpacity="0.3" />
                </svg>
              </div>

              <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-8 relative z-10">
                Turn your leads <br/> into <span className="text-[#CA8A04]">licensed pilots.</span>
              </h2>
              <p className="text-gray-400 max-w-xl mb-12 text-lg relative z-10">
                Stop losing international prospects to slow processes. Join the academies using SkyHighCRM to dominate local and global flight markets.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 relative z-10">
                <button className="gold-gradient text-white px-10 py-5 rounded-sm font-bold btn-luxury">
                  Skyrocket Your Sales
                </button>
                <button className="border border-white/20 text-white px-10 py-5 rounded-sm font-bold hover:bg-white/5 transition-all">
                  Request Private Demo
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      
      {/* Sticky Quick Contact Trigger */}
      <div className="fixed bottom-8 right-8 z-40">
        <button className="w-16 h-16 bg-[#1C1917] text-[#CA8A04] rounded-full shadow-2xl flex items-center justify-center btn-hover-effect" aria-label="Talk to a sales expert">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default App;
