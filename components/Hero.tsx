
import React from 'react';
import { FormOption } from '../types';

interface HeroProps {
  onCtaClick: (option: FormOption) => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 relative overflow-hidden bg-gradient-to-b from-blue-50 to-white">
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/4"></div>
      <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-blue-50 rounded-full blur-3xl opacity-30"></div>
      
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <div className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-blue-600 uppercase bg-blue-100 rounded-full">
          Performance Marketing Agency
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
          We Engineer Growth, <br className="hidden md:block" />
          <span className="text-blue-600">Not Just Ads.</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
          Performance-driven digital marketing agency helping startups and businesses grow with SEO, Google Ads, and Meta Ads.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => onCtaClick(FormOption.StrategyCall)}
            className="w-full sm:w-auto bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200"
          >
            Book a Free Strategy Call
          </button>
          <button
            onClick={() => onCtaClick(FormOption.FreeAudit)}
            className="w-full sm:w-auto bg-white text-slate-900 border-2 border-slate-200 px-8 py-4 rounded-xl text-lg font-bold hover:bg-slate-50 transition-all"
          >
            Get a Free Audit
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
