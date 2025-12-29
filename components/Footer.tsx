
import React from 'react';
import { SOCIAL_LINKS } from '../constants';
import { TrendingUp } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, label: string) => {
    e.preventDefault();
    const idMap: Record<string, string> = {
      'Services': 'services',
      'Trust & Proof': 'trust',
      'About Abishek': 'about',
      'Contact': 'contact'
    };
    
    const targetId = idMap[label] || label.toLowerCase();
    const element = document.getElementById(targetId);
    
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      window.history.pushState(null, '', `#${targetId}`);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div 
              className="flex items-center gap-2 mb-6 cursor-pointer group w-fit" 
              onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); window.history.pushState(null, '', '/'); }}
            >
              <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white shadow-lg transition-transform duration-300 group-hover:scale-105">
                <TrendingUp size={24} strokeWidth={2.5} />
              </div>
              <div className="flex flex-col -space-y-1">
                <span className="text-xl font-black tracking-tight text-white uppercase">
                  Growth
                </span>
                <span className="text-sm font-bold text-blue-400 tracking-wider">
                  WITH ABISHEK
                </span>
              </div>
            </div>
            <p className="max-w-sm text-slate-400 leading-relaxed mb-8 text-sm">
              We engineer growth systems for the modern economy. Specializing in performance marketing that drives actual ROI, not just vanity metrics.
            </p>
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((social, i) => (
                <a 
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 transition-all"
                  aria-label={`Follow Abishek on ${social.platform}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-4">
              {['Services', 'Trust & Proof', 'About Abishek', 'Contact'].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${(item === 'Trust & Proof' ? 'trust' : item === 'About Abishek' ? 'about' : item).toLowerCase()}`}
                    onClick={(e) => handleNavClick(e, item)}
                    className="hover:text-white transition-colors text-sm font-medium"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li>Electronic City Bengaluru, Karnataka</li>
              <li className="font-medium text-slate-300 underline-offset-4 hover:underline">
                <a href="mailto:abishekkumarrp@gmail.com">abishekkumarrp@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {currentYear} Growth with Abishek. All rights reserved.</p>
          <nav className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
