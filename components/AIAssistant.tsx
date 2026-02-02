
import React, { useState } from 'react';
import { generateTrainingRoadmap } from '../services/geminiService';

const AIAssistant: React.FC = () => {
  const [goal, setGoal] = useState('');
  const [loading, setLoading] = useState(false);
  const [strategy, setStrategy] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!goal.trim()) {
      setError('Please provide lead details or a target region to generate a strategy.');
      return;
    }
    
    setLoading(true);
    try {
      // Reusing the same service structure but changing the prompt context conceptually
      const data = await generateTrainingRoadmap(`Recruitment strategy for: ${goal}. Include regional barriers, selling points, and visa timeline.`);
      if (data) {
        setStrategy(data);
      } else {
        setError('Error generating recruitment strategy. Please try again.');
      }
    } catch (err) {
      setError('System communication error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-32 bg-[#FAFAF9] relative" aria-labelledby="ai-assistant-title">
      <div className="max-w-6xl mx-auto px-6">
        <div className="glass p-1 rounded-3xl overflow-hidden shadow-2xl border-white/50">
          <div className="bg-[#1C1917] p-8 md:p-16 rounded-[1.25rem] flex flex-col lg:flex-row gap-16 items-start">
            
            <div className="lg:w-1/2">
              <div className="inline-block px-3 py-1 bg-[#CA8A04]/20 text-[#CA8A04] rounded-sm text-[10px] font-bold tracking-widest uppercase mb-6">
                SALES CO-PILOT BETA
              </div>
              <h3 id="ai-assistant-title" className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
                Close More <br/> Leads with <span className="text-[#CA8A04]">AI Intel.</span>
              </h3>
              <p className="text-gray-400 mb-10 text-lg leading-relaxed">
                Enter your target student profile or a specific global region. Our AI generates a bespoke recruitment strategy and enrollment timeline.
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="student-goal" className="text-xs font-bold uppercase tracking-widest text-gray-400">
                    Lead Profile or Target Region
                  </label>
                  <div className="relative group">
                    <textarea 
                      id="student-goal"
                      className={`w-full h-40 p-6 bg-white/5 rounded-sm border ${error ? 'border-red-500' : 'border-white/10'} text-white placeholder-gray-500 focus:border-[#CA8A04] focus:ring-0 outline-none transition-all font-mono text-sm leading-relaxed`}
                      placeholder="e.g. Recruiting 20 students from Brazil for a commercial pilot program. They need visa support and financing info."
                      value={goal}
                      onChange={(e) => {
                        setGoal(e.target.value);
                        if (error) setError(null);
                      }}
                      aria-describedby={error ? "goal-error" : undefined}
                    ></textarea>
                    <div className="absolute bottom-4 right-4 text-[9px] font-mono text-gray-500" aria-hidden="true">INTEL_READY</div>
                  </div>
                  {error && (
                    <p id="goal-error" className="text-red-400 text-xs font-bold mt-1 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {error}
                    </p>
                  )}
                </div>
                
                <button 
                  type="submit"
                  className="w-full gold-gradient text-white py-5 rounded-sm font-bold text-sm tracking-widest uppercase btn-luxury"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-3">
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                      Analyzing Market Data...
                    </span>
                  ) : 'Generate Recruitment Strategy'}
                </button>
              </form>
            </div>

            <div className="lg:w-1/2 w-full self-stretch">
              <div className="h-full min-h-[400px] bg-white rounded-xl border border-gray-100 p-8 flex flex-col shadow-inner relative overflow-hidden" role="region" aria-live="polite">
                <div className="absolute top-0 right-0 p-4">
                   <div className="w-3 h-3 rounded-full bg-green-500/20 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                   </div>
                </div>

                {!strategy && !loading && (
                  <div className="flex-1 flex flex-col items-center justify-center text-center opacity-50">
                    <div className="w-20 h-20 border border-gray-100 rounded-full flex items-center justify-center mb-6">
                      <svg className="w-10 h-10 text-[#78716C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
                      </svg>
                    </div>
                    <p className="text-[#78716C] font-mono text-xs uppercase tracking-widest">Awaiting Recruitment Parameters</p>
                  </div>
                )}

                {loading && (
                  <div className="flex-1 space-y-8 py-10">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="flex gap-4 animate-pulse">
                        <div className="w-8 h-8 rounded-full bg-gray-100"></div>
                        <div className="flex-1 space-y-3">
                          <div className="h-4 bg-gray-100 rounded w-1/3"></div>
                          <div className="h-3 bg-gray-50 rounded w-full"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {strategy && (
                  <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar animate-in fade-in slide-in-from-right-4 duration-700">
                    <div className="mb-10 flex items-center justify-between border-b border-gray-100 pb-6">
                       <div>
                         <h4 className="text-2xl font-black text-[#1C1917]">Recruitment Plan</h4>
                         <p className="text-[10px] text-[#CA8A04] font-bold uppercase tracking-widest mt-1">Market Analysis Engine v4.0</p>
                       </div>
                       <div className="text-right">
                          <p className="text-[10px] uppercase text-[#78716C] font-bold">Enrollment Cycle</p>
                          <p className="text-2xl font-black text-[#1C1917]">{strategy.totalMonths}mo</p>
                       </div>
                    </div>
                    
                    <div className="space-y-10 relative">
                      <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-100" aria-hidden="true"></div>
                      {strategy.roadmap.map((item: any, idx: number) => (
                        <div key={idx} className="flex gap-8 relative z-10 group">
                          <div className="w-8 h-8 rounded-sm bg-[#1C1917] flex items-center justify-center text-[10px] text-[#CA8A04] font-black group-hover:scale-110 transition-transform">
                            0{idx + 1}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                               <p className="font-bold text-[#1C1917]">{item.phase}</p>
                               <span className="text-[9px] font-mono bg-[#FAFAF9] px-2 py-1 rounded border border-gray-100">STEP {idx + 1}</span>
                            </div>
                            <p className="text-xs text-[#78716C] leading-relaxed">{item.focus}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAssistant;
