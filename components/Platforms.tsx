
import React from 'react';
import { PLATFORMS } from '../constants';

const Platforms: React.FC = () => {
  return (
    <section className="py-16 px-4 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-center text-sm font-bold text-slate-400 uppercase tracking-widest mb-10">
          Platforms & Tools I Work With
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8 items-center justify-items-center opacity-60 grayscale hover:grayscale-0 transition-all">
          {PLATFORMS.map((platform, index) => (
            <div key={index} className="text-center">
              <span className="text-lg font-bold text-slate-800 whitespace-nowrap">
                {platform}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Platforms;
