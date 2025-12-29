
import React from 'react';
import { Linkedin, Twitter, Instagram, Youtube, Search, Facebook, LineChart, Globe, Zap } from 'lucide-react';
import { SocialLink, Service, Testimonial } from './types';

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: 'LinkedIn',
    url: 'https://linkedin.com/in/abishekgupta',
    icon: <Linkedin size={20} />
  },
  {
    platform: 'X',
    url: 'https://x.com/growthwithabish?s=21',
    icon: <Twitter size={20} />
  },
  {
    platform: 'Instagram',
    url: 'https://www.instagram.com/growthwithabishek?igsh=b3NvYjY2eGkzaWxk',
    icon: <Instagram size={20} />
  },
  {
    platform: 'YouTube',
    url: 'https://www.youtube.com/@Growthwithabishek',
    icon: <Youtube size={20} />
  }
];

export const SERVICES: Service[] = [
  {
    title: 'Google Ads',
    description: 'Dominate Search, Display, and YouTube with precision-targeted campaigns designed to maximize ROI.',
    icon: <Search className="text-blue-600" size={24} />
  },
  {
    title: 'Meta Ads',
    description: 'Scalable advertising strategies across Facebook and Instagram to build brand awareness and drive sales.',
    icon: <Facebook className="text-blue-500" size={24} />
  },
  {
    title: 'SEO',
    description: 'Comprehensive On-page, Technical, and Content SEO to rank your business where it matters most.',
    icon: <Globe className="text-green-600" size={24} />
  },
  {
    title: 'Conversion Optimization',
    description: 'Turning your website traffic into revenue with data-backed UI/UX and psychological triggers.',
    icon: <Zap className="text-yellow-500" size={24} />
  },
  {
    title: 'Tracking & Analytics',
    description: 'End-to-end setup of GA4, GTM, and custom dashboards for full visibility into your customer journey.',
    icon: <LineChart className="text-purple-600" size={24} />
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Sarah',
    initial: 'K.',
    text: "Abishek completely transformed our Google Ads performance. Within three months, our cost-per-acquisition dropped by 40% while volume increased. His focus on data is unmatched."
  },
  {
    name: 'Michael',
    initial: 'R.',
    text: "Working with Growth with Abishek was a game-changer for our SaaS startup. The SEO strategy alone brought us more organic leads than we ever got from cold outreach."
  },
  {
    name: 'Jessica',
    initial: 'L.',
    text: "He doesn't just run ads; he understands the business funnel. Our conversion rate optimization audit led to simple changes that boosted our ROI significantly."
  },
  {
    name: 'Arjun',
    initial: 'P.',
    text: "Transparent, professional, and results-oriented. The tracking setup he implemented gave us the first real look at our marketing attribution. Highly recommended."
  }
];

export const PLATFORMS = [
  'Google Ads',
  'Meta Ads',
  'Shopify',
  'WordPress',
  'Google Analytics',
  'Google Search Console',
  'Klaviyo'
];
