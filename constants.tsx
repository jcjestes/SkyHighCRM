
import React from 'react';
import { NavItem, Feature, Testimonial } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Pipeline', href: '#pipeline' },
  { label: 'AI Marketing', href: '#marketing' },
  { label: 'Lead Gen', href: '#lead-gen' },
  { label: 'Pricing', href: '#pricing' },
];

export const FEATURES: Feature[] = [
  {
    title: 'AI Lead Discovery',
    description: 'Proprietary engine that scans global signals to identify high-intent prospective students looking for flight training abroad.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    title: 'Precision Marketing',
    description: 'Automated multi-channel campaigns integrated with AI. Tailor your message to regional cultural nuances and visa requirements.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
      </svg>
    ),
  },
  {
    title: 'Conversion Intelligence',
    description: 'Analyze lead behavior in real-time. Our AI scores prospects based on engagement with your marketing collateral.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
      </svg>
    ),
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Marco Rossi',
    role: 'Director of Recruitment',
    academy: 'Milan Aero Academy',
    content: 'SkyHighCRM streamlined our international outreach. We increased our student intake from South America by 40% in just six months.',
    avatar: 'https://picsum.photos/id/1012/100/100',
  },
  {
    name: 'Linda Gao',
    role: 'Head of Sales',
    academy: 'Pacific Flight Center',
    content: 'The lead scoring is a game changer. My sales reps no longer waste time on tire-kickers; we focus only on ready-to-fly prospects.',
    avatar: 'https://picsum.photos/id/1027/100/100',
  },
];
