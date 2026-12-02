import React, { useState } from 'react';
import { 
  Terminal, 
  GraduationCap, 
  Briefcase, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { educationData, experienceData } from '../data/portfolioData';

const Timeline = () => {
  const [activeTab, setActiveTab] = useState('education');

  return (
    <section id="timeline" className="relative py-24 bg-[#050914] overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 -left-32 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono-code uppercase tracking-widest mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>05 // Academic & Career Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-heading tracking-tight">
            Education & <span className="text-gradient-cyan">Industry Training</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mt-3 font-light">
            My academic background and completed training programs in Core Java, Artificial Intelligence, Machine Learning, and Azure Data Fundamentals.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-4" />
        </div>

        {/* Tab Toggle */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center p-1.5 rounded-full bg-slate-900/90 border border-white/10 shadow-lg">
            <button
              onClick={() => setActiveTab('education')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === 'education'
                  ? 'bg-cyan-500 text-slate-950 shadow-[0_0_20px_rgba(0,245,212,0.4)]'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Academic Education</span>
            </button>
            <button
              onClick={() => setActiveTab('training')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === 'training'
                  ? 'bg-cyan-500 text-slate-950 shadow-[0_0_20px_rgba(0,245,212,0.4)]'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Training & Internships</span>
            </button>
          </div>
        </div>

        {/* Timeline Content */}
        <div className="relative pl-6 sm:pl-10 border-l border-cyan-500/20 space-y-10">
          
          {/* EDUCATION VIEW */}
          {activeTab === 'education' &&
            educationData.map((item, idx) => (
              <div key={idx} className="relative group">
                
                {/* Glowing Milestone Node */}
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-cyan-400 border-4 border-[#050914] shadow-[0_0_12px_#00f5d4] group-hover:scale-125 transition-transform" />

                {/* Card Container */}
                <div className="glass-card p-6 sm:p-7 rounded-2xl border border-white/10 hover:border-cyan-500/40 relative">
                  
                  {/* Header Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono-code font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                      {item.badge}
                    </span>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono-code">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{item.duration}</span>
                    </div>
                  </div>

                  {/* Degree & Institution */}
                  <h3 className="text-xl font-bold text-white font-heading group-hover:text-cyan-300 transition-colors">
                    {item.degree}
                  </h3>
                  
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mb-4 mt-1">
                    <span className="text-purple-300 font-semibold">{item.institution}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-pink-400" />
                      {item.location}
                    </span>
                    <span>•</span>
                    <span className="text-cyan-300 font-mono-code font-bold">
                      {item.score}
                    </span>
                  </div>

                  {/* Highlights Bullet List */}
                  <div className="space-y-1.5 pt-2 border-t border-white/5">
                    {item.highlights.map((h, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            ))}

          {/* TRAINING & INTERNSHIP VIEW */}
          {activeTab === 'training' &&
            experienceData.map((item, idx) => (
              <div key={idx} className="relative group">
                
                {/* Glowing Milestone Node */}
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-purple-400 border-4 border-[#050914] shadow-[0_0_12px_#c084fc] group-hover:scale-125 transition-transform" />

                {/* Card Container */}
                <div className="glass-card p-6 sm:p-7 rounded-2xl border border-white/10 hover:border-purple-500/40 relative">
                  
                  {/* Header Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono-code font-bold bg-purple-500/10 text-purple-300 border border-purple-500/30">
                        {item.type}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono-code ${
                        item.status === 'Completed'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                      }`}>
                        {item.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono-code">
                      <Calendar className="w-3.5 h-3.5 text-purple-400" />
                      <span>{item.duration}</span>
                    </div>
                  </div>

                  {/* Program & Role */}
                  <h3 className="text-xl font-bold text-white font-heading group-hover:text-purple-300 transition-colors">
                    {item.program}
                  </h3>
                  
                  <div className="text-xs text-cyan-300 font-semibold mb-3 mt-0.5">
                    Role: {item.role}
                  </div>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4 font-light">
                    {item.description}
                  </p>

                  {/* Topics Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                    {item.topics.map((topic, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono-code bg-white/[0.03] border border-white/10 text-slate-300"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                </div>
              </div>
            ))}

        </div>

      </div>
    </section>
  );
};

export default Timeline;
