import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  FileText, 
  Mail, 
  Terminal, 
  Sparkles, 
  Award, 
  Code2, 
  Cpu, 
  Database,
  Download,
  ExternalLink
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from './SocialIcons';
import { personalInfo } from '../data/portfolioData';

const Hero = () => {
  const [currentTaglineIndex, setCurrentTaglineIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // Typewriter effect
  useEffect(() => {
    const fullText = personalInfo.taglines[currentTaglineIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        setDisplayedText(fullText.substring(0, displayedText.length + 1));
        if (displayedText.length === fullText.length) {
          // Pause at end
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        // Deleting
        setDisplayedText(fullText.substring(0, displayedText.length - 1));
        if (displayedText.length === 0) {
          setIsDeleting(false);
          setCurrentTaglineIndex((prev) => (prev + 1) % personalInfo.taglines.length);
        }
      }
    }, isDeleting ? 40 : 80);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentTaglineIndex]);

  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
      {/* Background Neon Orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Cyber Grid Pattern */}
      <div className="absolute inset-0 bg-cyber-grid opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Bio & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-mono-code mb-6 shadow-[0_0_20px_rgba(0,245,212,0.15)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
              </span>
              <span>{personalInfo.status}</span>
            </div>

            {/* Main Greeting */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-4 leading-[1.1] font-heading">
              Hi, I'm{' '}
              <span className="text-gradient-cyan block sm:inline">
                {personalInfo.name}
              </span>
            </h1>

            {/* Typewriter Subtitle */}
            <div className="h-10 sm:h-12 flex items-center mb-6">
              <span className="text-lg sm:text-2xl font-mono-code text-purple-300 font-medium">
                {displayedText}
                <span className="inline-block w-2.5 h-6 ml-1 bg-cyan-400 animate-pulse align-middle" />
              </span>
            </div>

            {/* Short Bio */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl mb-8 font-light">
              Computer Science (AI & ML) student at <strong className="text-white font-semibold">GLA University</strong>, interested in <span className="text-cyan-300 font-medium">Data Science</span>, <span className="text-purple-300 font-medium">Machine Learning</span>, and <span className="text-blue-300 font-medium">Generative AI</span>. I build practical applications using Python, RAG, and deep learning technologies.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10 w-full sm:w-auto">
              <a
                href="#projects"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full font-semibold text-sm bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 hover:brightness-110 transition-all duration-300 shadow-[0_0_25px_rgba(0,245,212,0.35)] flex items-center justify-center gap-2 group hover:scale-105 active:scale-95"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="/Dheeraj_Yadav_Resume.pdf"
                download
                className="w-full sm:w-auto px-7 py-3.5 rounded-full font-semibold text-sm bg-slate-900/80 hover:bg-slate-800 text-cyan-300 border border-cyan-500/30 hover:border-cyan-400 transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,245,212,0.1)] hover:scale-105 active:scale-95"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full font-medium text-sm text-slate-300 hover:text-white border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.05] transition-all flex items-center justify-center gap-2"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links Bar */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono-code text-slate-500 uppercase tracking-widest mr-2 hidden sm:inline">
                Connect:
              </span>
              
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-slate-900/80 border border-white/10 flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-all duration-200 shadow-md hover:-translate-y-1"
                title="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.linkedIn}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-slate-900/80 border border-white/10 flex items-center justify-center text-slate-300 hover:text-blue-400 hover:border-blue-500/40 hover:bg-blue-500/10 transition-all duration-200 shadow-md hover:-translate-y-1"
                title="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-slate-900/80 border border-white/10 flex items-center justify-center text-slate-300 hover:text-amber-400 hover:border-amber-500/40 hover:bg-amber-500/10 transition-all duration-200 shadow-md hover:-translate-y-1"
                title="LeetCode Profile"
              >
                <LeetCodeIcon className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                className="w-10 h-10 rounded-full bg-slate-900/80 border border-white/10 flex items-center justify-center text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 hover:bg-emerald-500/10 transition-all duration-200 shadow-md hover:-translate-y-1"
                title="Direct Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Right Column: High-tech Avatar with Orbiting Elements */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <div className="relative w-72 h-72 sm:w-88 sm:h-88 md:w-96 md:h-96 flex items-center justify-center">
              
              {/* Outer Orbit Rings */}
              <div className="absolute w-[115%] h-[115%] rounded-full border border-cyan-500/20 animate-orbit" />
              <div className="absolute w-[130%] h-[130%] rounded-full border border-dashed border-purple-500/20 animate-orbit-reverse" />
              <div className="absolute w-[145%] h-[145%] rounded-full border border-pink-500/15 animate-orbit" />

              {/* Pulsing Aura */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/25 via-purple-600/20 to-blue-500/25 blur-2xl animate-pulse" />

              {/* Profile Image Container */}
              <div className="relative z-10 w-64 h-64 sm:w-76 sm:h-76 md:w-80 md:h-80 rounded-full p-2 bg-gradient-to-tr from-cyan-400 via-purple-500 to-blue-500 shadow-[0_0_50px_rgba(0,245,212,0.25)]">
                <div className="w-full h-full rounded-full overflow-hidden bg-slate-950 relative border-2 border-slate-900">
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-top filter brightness-105 contrast-105 hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      // Fallback if image path has issue
                      e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80';
                    }}
                  />
                  {/* Subtle Tech Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Floating Badge 1: Top Right */}
              <div className="absolute -top-3 -right-4 sm:-right-8 z-20 glass-panel px-3.5 py-2 rounded-2xl flex items-center gap-2.5 shadow-2xl animate-float border border-cyan-500/30">
                <div className="w-7 h-7 rounded-lg bg-cyan-500/15 text-cyan-300 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-mono-code uppercase">Focus Area</div>
                  <div className="text-xs font-bold text-white">Generative AI & RAG</div>
                </div>
              </div>

              {/* Floating Badge 2: Bottom Left */}
              <div 
                className="absolute -bottom-4 -left-4 sm:-left-8 z-20 glass-panel px-3.5 py-2 rounded-2xl flex items-center gap-2.5 shadow-2xl animate-float border border-purple-500/30"
                style={{ animationDelay: '1.5s' }}
              >
                <div className="w-7 h-7 rounded-lg bg-purple-500/15 text-purple-300 flex items-center justify-center">
                  <Cpu className="w-4 h-4 text-purple-400" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-mono-code uppercase">Cloud & Backend</div>
                  <div className="text-xs font-bold text-white">FastAPI & Azure</div>
                </div>
              </div>

              {/* Floating Badge 3: Middle Right */}
              <div 
                className="hidden sm:flex absolute bottom-14 -right-10 z-20 glass-panel px-3.5 py-2 rounded-2xl items-center gap-2.5 shadow-2xl animate-float border border-amber-500/30"
                style={{ animationDelay: '2.5s' }}
              >
                <div className="w-7 h-7 rounded-lg bg-amber-500/15 text-amber-300 flex items-center justify-center">
                  <Award className="w-4 h-4 text-amber-400" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-mono-code uppercase">Hackathon</div>
                  <div className="text-xs font-bold text-white">#2 ML Manthan 2.0</div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Quick Stats Grid */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
          {personalInfo.stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-card p-5 rounded-2xl flex flex-col items-center justify-center text-center group hover:border-cyan-500/40 relative overflow-hidden"
            >
              <div className="text-3xl sm:text-4xl font-extrabold font-mono-code text-gradient-cyan mb-1 group-hover:scale-105 transition-transform">
                {stat.value}
              </div>
              <div className="text-xs font-bold text-white uppercase tracking-wider mb-0.5">
                {stat.label}
              </div>
              <div className="text-[11px] text-slate-400 font-mono-code">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Hero;
