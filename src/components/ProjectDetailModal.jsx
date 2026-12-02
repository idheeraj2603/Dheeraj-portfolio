import React from 'react';
import { X, ExternalLink, Sparkles, CheckCircle2, Layers, Cpu, Database } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

const ProjectDetailModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-panel rounded-3xl border border-cyan-500/30 p-6 sm:p-8 shadow-2xl bg-[#080d1e]/95 text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Category & Badge */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="px-3 py-1 rounded-full text-xs font-mono-code font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
            {project.category}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-mono-code bg-purple-500/15 text-purple-300 border border-purple-500/30">
            {project.badge}
          </span>
        </div>

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading mb-2">
          {project.title}
        </h2>
        <p className="text-sm font-medium text-cyan-400 font-mono-code mb-6">
          {project.tagline}
        </p>

        {/* Project Image Banner */}
        <div className="w-full h-56 sm:h-72 rounded-2xl overflow-hidden mb-6 relative border border-white/10 group">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
        </div>

        {/* Long Description */}
        <div className="mb-6">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono-code mb-2 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span>Architecture & Overview</span>
          </h4>
          <p className="text-slate-300 text-sm leading-relaxed">
            {project.longDescription || project.description}
          </p>
        </div>

        {/* Key Features List */}
        {project.features && (
          <div className="mb-6">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono-code mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Key Technical Highlights</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-300 bg-white/[0.02] p-2.5 rounded-xl border border-white/5">
                  <span className="text-cyan-400 font-bold font-mono-code">▸</span>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack Tags */}
        <div className="mb-8">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono-code mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-purple-400" />
            <span>Technologies & Tools</span>
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg text-xs font-mono-code bg-slate-900 border border-cyan-500/20 text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex-1 sm:flex-none px-6 py-3 rounded-full font-semibold text-xs bg-slate-900 border border-white/20 text-white hover:bg-slate-800 hover:border-cyan-400 transition-all flex items-center justify-center gap-2"
          >
            <GithubIcon className="w-4 h-4 text-slate-300" />
            <span>View Source Code</span>
          </a>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="flex-1 sm:flex-none px-6 py-3 rounded-full font-semibold text-xs bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,245,212,0.3)]"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open Live Demo</span>
            </a>
          )}

          <button
            onClick={onClose}
            className="px-5 py-3 rounded-full text-xs font-medium text-slate-400 hover:text-white transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProjectDetailModal;
