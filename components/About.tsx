
import React from 'react';
import { Linkedin, CheckCircle } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const About: React.FC = () => {
  const linkedin = SOCIAL_LINKS.find(s => s.platform === 'LinkedIn');

  return (
    <section id="about" className="py-24 px-4 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col items-center text-center">
          <div className="w-full">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-wide">
              <CheckCircle size={14} />
              LinkedIn Verified Strategist
            </div>
            <h2 className="text-4xl font-bold text-slate-900 mb-2">Abishek Gupta</h2>
            <p className="text-blue-600 font-semibold text-lg mb-8">Founder & Growth Strategist</p>
            
            <div className="prose prose-slate max-w-none text-slate-600 mb-10 space-y-6 text-lg leading-relaxed">
              <p>
                With over a half-decade of experience in the digital trenches, I've helped more than 50 businesses scale their revenue through performance-driven marketing systems.
              </p>
              <p>
                I don't just "manage ads"—I engineer end-to-end growth loops. My approach combines deep technical expertise in Google and Meta algorithms with a fundamental understanding of consumer psychology and conversion mechanics.
              </p>
              <p>
                My goal is simple: to provide the highest level of transparency and performance for startups and businesses that are ready to scale efficiently.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a 
                href={linkedin?.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#0077b5] text-white px-8 py-4 rounded-xl font-bold hover:brightness-110 transition-all shadow-lg shadow-blue-100"
              >
                <Linkedin size={20} />
                Connect on LinkedIn
              </a>
              
              <div className="flex gap-4">
                {SOCIAL_LINKS.filter(s => s.platform !== 'LinkedIn').map((social, i) => (
                  <a 
                    key={i}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white border border-slate-200 rounded-full text-slate-400 hover:text-blue-600 hover:border-blue-100 transition-all shadow-sm"
                    aria-label={social.platform}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
