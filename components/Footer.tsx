
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-[#F5F5F4] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
             <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-[#1C1917] flex items-center justify-center rounded-sm">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#CA8A04]" fill="currentColor">
                  <path d="M21 16.5c0 .38-.21.71-.53.88l-7.97 4.13c-.31.17-.67.17-.98 0l-7.99-4.13c-.32-.17-.53-.5-.53-.88V7.5c0-.38.21-.71.53-.88l7.99-4.13c.31-.17.67-.17.98 0l7.97 4.13c.32.17.53.5.53.88v9z"/>
                </svg>
              </div>
              <span className="text-lg font-heading font-bold tracking-tighter text-[#1C1917]">SKYHIGH<span className="text-[#CA8A04]">CRM</span></span>
            </div>
            <p className="text-[#78716C] max-w-sm leading-relaxed mb-6">
              Empowering flight academies to recruit, enroll, and grow with the world's most advanced sales intelligence platform.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'LinkedIn', 'Instagram'].map(social => (
                <a key={social} href="#" className="w-10 h-10 rounded-full bg-[#FAFAF9] flex items-center justify-center text-[#1C1917] hover:bg-[#CA8A04] hover:text-white transition-all">
                   <span className="sr-only">{social}</span>
                   <div className="w-5 h-5 bg-current opacity-20 rounded-sm"></div>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-[#1C1917] mb-6">Sales Tools</h4>
            <ul className="space-y-4 text-sm text-[#78716C]">
              <li><a href="#" className="hover:text-[#CA8A04] transition-colors">Lead Management</a></li>
              <li><a href="#" className="hover:text-[#CA8A04] transition-colors">International CRM</a></li>
              <li><a href="#" className="hover:text-[#CA8A04] transition-colors">Agent Portal</a></li>
              <li><a href="#" className="hover:text-[#CA8A04] transition-colors">Conversion Insights</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[#1C1917] mb-6">Resources</h4>
            <ul className="space-y-4 text-sm text-[#78716C]">
              <li><a href="#" className="hover:text-[#CA8A04] transition-colors">Recruitment Guide</a></li>
              <li><a href="#" className="hover:text-[#CA8A04] transition-colors">Visa Guidelines</a></li>
              <li><a href="#" className="hover:text-[#CA8A04] transition-colors">Success Stories</a></li>
              <li><a href="#" className="hover:text-[#CA8A04] transition-colors">Support Hub</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#F5F5F4] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[#78716C]">
            © 2025 SkyHighCRM. Precision Recruitment. Infinite Growth.
          </p>
          <div className="flex gap-8 text-xs text-[#78716C]">
            <a href="#" className="hover:text-[#CA8A04]">Privacy Policy</a>
            <a href="#" className="hover:text-[#CA8A04]">Terms of Service</a>
            <a href="#" className="hover:text-[#CA8A04]">GDPR Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
