import React, { useState } from 'react';
import { Terminal, Brain, Sparkles, Code, BarChart3, Server, Wrench, Search, Cpu } from 'lucide-react';
import { skillsData } from '../data/portfolioData';

const iconMap = {
  Brain,
  Sparkles,
  Code,
  BarChart3,
  Server,
  Wrench
};

const Skills = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = skillsData.categories
    .map((category) => ({
      ...category,
      skills: category.skills.filter((skill) =>
        skill.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }))
    .filter((category) =>
      (activeTab === 'all' || category.id === activeTab) && category.skills.length > 0
    );

  return (
    <section id="skills" className="relative py-24 bg-[#030712] overflow-hidden">
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono-code uppercase tracking-widest mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>02 // Technical Skills</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-heading tracking-tight">
            Skills, Tools & <span className="text-gradient-cyan">Technologies</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mt-3 font-light">
            Technologies and tools I have studied or applied through coursework, training, and projects.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-4" />
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-full bg-slate-900/80 border border-white/10 max-w-full">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'all' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              All Skills
            </button>
            {skillsData.categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 py-1.5 rounded-full text-xs transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === cat.id ? 'bg-cyan-500 text-slate-950 font-semibold' : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-full text-xs bg-slate-900/80 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 font-mono-code"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) => {
            const Icon = iconMap[category.icon] || Cpu;
            return (
              <div key={category.id} className="glass-card rounded-2xl p-6 relative group overflow-hidden border border-white/10">
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${category.color}`} />
                <div className="flex items-center gap-3.5 mb-5">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${category.color} p-0.5 flex items-center justify-center`}>
                    <div className="w-full h-full bg-[#060b19] rounded-[10px] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-cyan-400" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white font-heading">{category.title}</h3>
                    <p className="text-[11px] text-slate-400 font-mono-code">{category.skills.length} skills & tools</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill} className="px-3 py-1.5 rounded-lg text-xs bg-white/[0.04] border border-white/10 text-slate-200 hover:border-cyan-500/40 hover:text-cyan-200 transition-colors">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 p-6 rounded-2xl glass-panel border border-cyan-500/20 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Learning Through Building</h4>
              <p className="text-xs text-slate-400">I continue strengthening my skills through practical projects, coursework, and hands-on learning.</p>
            </div>
          </div>
          <a href="#projects" className="px-5 py-2.5 rounded-full text-xs font-semibold bg-slate-900 border border-cyan-500/30 text-cyan-300 hover:text-white hover:bg-cyan-500/10 transition-colors whitespace-nowrap">
            Explore Projects →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Skills;
