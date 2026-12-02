import React from 'react';
import { Terminal, ArrowUp, Mail, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from './SocialIcons';
import { personalInfo } from '../data/portfolioData';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#02050e] border-t border-white/10 pt-16 pb-12 overflow-hidden z-10">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-white/5">
          
          {/* Brand info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center text-slate-950 font-bold text-sm">
                <Terminal className="w-4 h-4 stroke-[2.5]" />
              </div>
              <span className="font-mono-code font-bold text-lg text-white">
                <span>dy</span>
                <span className="text-cyan-400">.</span>
                <span className="text-purple-400">dev</span>
              </span>
            </div>
            
            <p className="text-xs text-slate-400 max-w-sm">
              Portfolio of Dheeraj Yadav — Computer Science (AI & ML) student interested in Data Science, Machine Learning, and Generative AI.
            </p>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-cyan-500/20 text-slate-400 hover:text-cyan-300 border border-white/10 hover:border-cyan-500/40 flex items-center justify-center transition-all"
              title="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.linkedIn}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-blue-500/20 text-slate-400 hover:text-blue-300 border border-white/10 hover:border-blue-500/40 flex items-center justify-center transition-all"
              title="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.leetcode}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-amber-500/20 text-slate-400 hover:text-amber-300 border border-white/10 hover:border-amber-500/40 flex items-center justify-center transition-all"
              title="LeetCode"
            >
              <LeetCodeIcon className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-emerald-500/20 text-slate-400 hover:text-emerald-300 border border-white/10 hover:border-emerald-500/40 flex items-center justify-center transition-all"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full bg-cyan-500/10 hover:bg-cyan-500 text-cyan-400 hover:text-slate-950 border border-cyan-500/30 flex items-center justify-center transition-all cursor-pointer shadow-lg ml-2"
              title="Return to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-mono-code gap-4">
          <div>
            © {new Date().getFullYear()} Dheeraj Yadav. All rights reserved.
          </div>
          <div className="flex items-center gap-1.5 text-slate-400">
            <span>Built with React, Tailwind CSS & Generative AI focus</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
