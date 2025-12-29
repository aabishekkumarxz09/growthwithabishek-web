// Import React to provide access to the React namespace for types like ReactNode
import React from 'react';

export enum FormOption {
  FreeAudit = 'Free Performance Audit',
  StrategyCall = 'Strategy Call',
  GoogleAds = 'Google Ads Setup & Management',
  MetaAds = 'Meta Ads',
  SEO = 'SEO Services',
  Conversion = 'Website Conversion Optimization',
  Tracking = 'Tracking & Analytics Setup',
  NotSure = 'Not Sure (Need Guidance)'
}

export interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Testimonial {
  name: string;
  initial: string;
  text: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: React.ReactNode;
}
