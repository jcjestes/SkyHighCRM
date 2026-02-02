
import React, { useState } from 'react';
import { generateMarketingCampaign } from '../services/geminiService';

const MarketingStudio: React.FC = () => {
  const [region, setRegion] = useState('');
  const [program, setProgram] = useState('Commercial Pilot');
  const [loading, setLoading] = useState(false);
  const [campaign, setCampaign] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!region.trim()) {
      setError('Target region is required to customize the campaign.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await generateMarketingCampaign(region, program);
      if (data) setCampaign(data);
      else setError('Failed to initialize AI campaign engine.');
    } catch (err) {
      setError('System failure in campaign generation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="marketing" className="py-32 bg-white relative overflow-hidden" aria-labelledby="marketing-studio-title">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-[#CA8A04] text-xs font-bold tracking-[0.4em] uppercase mb-8 flex items-center gap-4">
              <span className="h-px w-8 bg-[#CA8A04]" aria-hidden="true"></span>
              AI Marketing Studio
            </h2>
            <h3 id="marketing-studio-title" className="text-5xl font-heading font-black text-[#1C1917] mb-8 leading-tight">
              Deploy Global <br/> Campaigns <span className="text-gray-400">Autonomously.</span>
            </h3>
            <p className="text-[#78716C] text-lg mb-12 max-w-lg leading-relaxed">
              Generate localized lead generation funnels in seconds. Our AI analyzes regional search trends and student demographics to build the perfect hook.
            </p>
            
            <form onSubmit={handleGenerate} className="space-y-6 bg-[#FAFAF9] p-8 rounded-xl border border-[#F5F5F4]">
              <div className="flex flex-col gap-2">
                <label htmlFor="region-input" className="text-[10px] font-bold uppercase tracking-widest text-[#accent]">Target Recruitment Region</label>
                <input 
                  id="region-input"
                  type="text" 
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  placeholder="e.g. Southeast Asia, Brazil, GCC Region"
                  className="w-full px-4 py-3 bg-white border border-[#E7E5E4] rounded-sm focus:border-[#CA8A04] outline-none text-sm transition-all"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="program-select" className="text-[10px] font-bold uppercase tracking-widest text-[#accent]">Training Program Focus</label>
                <select 
                  id="program-select"
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-[#E7E5E4] rounded-sm focus:border-[#CA8A04] outline-none text-sm transition-all appearance-none"
                >
                  <option>Commercial Pilot (CPL)</option>
                  <option>Airline Transport (ATP)</option>
                  <option>Private Pilot (PPL)</option>
                  <option>Flight Instructor (CFI)</option>
                </select>
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full gold-gradient text-white py-4 rounded-sm font-bold text-xs tracking-[0.2em] uppercase btn-luxury flex items-center justify-center gap-3"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    Build AI Campaign
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </>
                )}
              </button>
              {error && <p className="text-red-500 text-[10px] font-bold uppercase text-center mt-2">{error}</p>}
            </form>
          </div>

          <div className="lg:w-1/2 w-full">
            <div className="relative min-h-[500px] glass bg-white/40 border-white rounded-3xl p-10 flex flex-col shadow-2xl transition-all duration-700">
              {!campaign && !loading && (
                <div className="flex-1 flex flex-col items-center justify-center text-center">
                  <div className="w-20 h-20 rounded-full bg-[#1C1917]/5 flex items-center justify-center mb-6">
                    <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                    </svg>
                  </div>
                  <p className="text-[#accent] font-mono text-[10px] uppercase tracking-widest">Awaiting Campaign Coordinates</p>
                </div>
              )}

              {loading && (
                <div className="space-y-8 animate-pulse">
                  <div className="h-10 bg-gray-100 rounded-sm w-3/4"></div>
                  <div className="h-32 bg-gray-100 rounded-sm w-full"></div>
                  <div className="space-y-4">
                    <div className="h-6 bg-gray-50 rounded-sm w-full"></div>
                    <div className="h-6 bg-gray-50 rounded-sm w-5/6"></div>
                  </div>
                </div>
              )}

              {campaign && (
                <div className="animate-in fade-in zoom-in-95 duration-700">
                  <div className="mb-8 pb-8 border-b border-[#E7E5E4]">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#CA8A04] mb-2">Primary Hook</p>
                    <h4 className="text-3xl font-heading font-black text-[#1C1917] tracking-tighter leading-none">{campaign.headline}</h4>
                  </div>
                  
                  <div className="mb-10 p-5 bg-[#1C1917] rounded-sm text-white">
                    <p className="text-[9px] font-bold uppercase tracking-widest text-[#CA8A04] mb-2">Lead Magnet Idea</p>
                    <p className="text-sm font-medium">{campaign.leadMagnet}</p>
                  </div>

                  <div className="space-y-6">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#accent]">Campaign Sequence</p>
                    {campaign.campaignSteps.map((step: any, idx: number) => (
                      <div key={idx} className="flex gap-4 group">
                        <div className="text-[10px] font-mono text-gray-300 mt-1">0{idx+1}</div>
                        <div className="flex-1">
                          <p className="text-xs font-bold text-[#1C1917] flex items-center justify-between">
                            {step.title}
                            <span className="text-[8px] px-1.5 py-0.5 bg-gray-100 rounded uppercase">{step.platform}</span>
                          </p>
                          <p className="text-xs text-[#78716C] mt-1 italic leading-relaxed">"{step.content}"</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <button className="mt-12 w-full py-4 border border-[#1C1917] text-[#1C1917] font-bold text-[10px] tracking-[0.2em] uppercase hover:bg-[#1C1917] hover:text-white transition-all">
                    Export to Marketing Suite
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketingStudio;
