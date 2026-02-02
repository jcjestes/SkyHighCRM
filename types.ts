
import React from 'react';

export interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Testimonial {
  name: string;
  role: string;
  academy: string;
  content: string;
  avatar: string;
}

export interface NavItem {
  label: string;
  href: string;
}
