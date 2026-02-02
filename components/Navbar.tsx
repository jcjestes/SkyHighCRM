
import React, { useState, useEffect } from 'react';
import { NAV_ITEMS } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'py-4 glass shadow-xl shadow-black/5' : 'py-8 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-[#1C1917] flex items-center justify-center rounded-sm transition-transform duration-500 group-hover:rotate-12">
            <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#CA8A04]" fill="currentColor">
              <path d="M21 16.5c0 .38-.21.71-.53.88l-7.97 4.13c-.31.17-.67.17-.98 0l-7.99-4.13c-.32-.17-.53-.5-.53-.88V7.5c0-.38.21-.71.53-.88l7.99-4.13c.31-.17.67-.17.98 0l7.97 4.13c.32.17.53.5.53.88v9z"/>
            </svg>
          </div>
          <span className="text-2xl font-heading font-black tracking-tighter text-[#1C1917]">SKYHIGH<span className="text-[#CA8A04]">CRM</span></span>
        </a>

        <div className="hidden md:flex items-center gap-12">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#292524] hover:text-[#CA8A04] transition-colors relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#CA8A04] transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-6">
          <button className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#292524] hover:text-[#CA8A04]">
            Login
          </button>
          <button className="gold-gradient text-white px-8 py-3 rounded-sm text-[11px] font-bold uppercase tracking-[0.15em] btn-luxury">
            Request Demo
          </button>
        </div>

        <button className="md:hidden text-[#1C1917]" aria-label="Toggle Menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
