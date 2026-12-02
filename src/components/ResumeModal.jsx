import React from 'react';
import { X, Download, Printer, ExternalLink, Mail, Phone, MapPin, Globe, Award, Briefcase, GraduationCap, Code } from 'lucide-react';
import { personalInfo, educationData, experienceData, certificationsData, projectsData, achievementsData } from '../data/portfolioData';

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto glass-panel rounded-3xl border border-cyan-500/30 p-6 sm:p-10 shadow-2xl bg-[#080d1e]/98 text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Action Toolbar */}
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/10 sticky -top-6 bg-[#080d1e]/90 backdrop-blur-md z-20 pt-2">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs font-mono-code font-bold uppercase tracking-wider text-cyan-300">
              Official Resume Preview
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/Dheeraj_Yadav_Resume.pdf"
              download
              className="px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 hover:brightness-110 transition-all flex items-center gap-1.5 shadow-md"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Resume</span>
            </a>
            <button
              onClick={handlePrint}
              className="px-4 py-1.5 rounded-full text-xs font-semibold bg-slate-800 text-cyan-300 border border-cyan-500/30 hover:bg-slate-700 transition-all flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Preview</span>
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Resume Content */}
        <div className="space-y-8 print:text-black print:bg-white">
          
          {/* Resume Header */}
          <div className="text-center pb-6 border-b border-white/10">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading mb-2">
              {personalInfo.name}
            </h1>
            <p className="text-sm text-cyan-400 font-mono-code mb-3">
              {personalInfo.title}
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-300 font-mono-code">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <a href={`mailto:${personalInfo.email}`} className="hover:underline">{personalInfo.email}</a>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-cyan-400" />
                <a href={`tel:${personalInfo.phone}`} className="hover:underline">{personalInfo.phone}</a>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-cyan-400" />
                <a href={personalInfo.linkedIn} target="_blank" rel="noreferrer" className="hover:underline">linkedin.com/in/dheeraj-yadav</a>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Code className="w-3.5 h-3.5 text-cyan-400" />
                <a href={personalInfo.github} target="_blank" rel="noreferrer" className="hover:underline">github.com/idheeraj2603</a>
              </span>
            </div>
          </div>

          {/* Profile Summary */}
          <div>
            <h2 className="text-xs font-mono-code font-bold uppercase tracking-widest text-cyan-400 mb-2 border-b border-cyan-500/30 pb-1">
              Profile Summary
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
              {personalInfo.bio}
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-mono-code font-bold uppercase tracking-widest text-cyan-400 mb-3 border-b border-cyan-500/30 pb-1">
              Education
            </h2>
            <div className="space-y-4">
              {educationData.map((edu, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-start justify-between text-xs gap-1">
                  <div>
                    <strong className="text-white font-semibold text-sm">{edu.institution}</strong>
                    <div className="text-slate-300">{edu.degree}</div>
                  </div>
                  <div className="sm:text-right font-mono-code text-slate-400">
                    <div>{edu.duration}</div>
                    <div className="text-cyan-300 font-semibold">{edu.score}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="text-xs font-mono-code font-bold uppercase tracking-widest text-cyan-400 mb-3 border-b border-cyan-500/30 pb-1">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-white/[0.02] p-3 rounded-xl border border-white/5">
                <strong className="text-white font-mono-code block mb-1">Programming:</strong>
                <span className="text-slate-300">Python, Java, C, SQL</span>
              </div>
              <div className="bg-white/[0.02] p-3 rounded-xl border border-white/5">
                <strong className="text-white font-mono-code block mb-1">Generative AI & LLMs:</strong>
                <span className="text-slate-300">RAG, LangChain, LLMs, ChromaDB, FAISS, Prompt Engineering</span>
              </div>
              <div className="bg-white/[0.02] p-3 rounded-xl border border-white/5">
                <strong className="text-white font-mono-code block mb-1">Machine Learning & CV:</strong>
                <span className="text-slate-300">TensorFlow, Keras, CNN, Scikit-learn, NLP, MediaPipe, GCN/ST-GCN</span>
              </div>
              <div className="bg-white/[0.02] p-3 rounded-xl border border-white/5">
                <strong className="text-white font-mono-code block mb-1">Backend & Cloud:</strong>
                <span className="text-slate-300">FastAPI, Flask, Microsoft Azure, PostgreSQL, Docker, Git, Excel, Power BI</span>
              </div>
            </div>
          </div>

          {/* Key Projects */}
          <div>
            <h2 className="text-xs font-mono-code font-bold uppercase tracking-widest text-cyan-400 mb-3 border-b border-cyan-500/30 pb-1">
              Selected Technical Projects
            </h2>
            <div className="space-y-4">
              {projectsData.slice(0, 3).map((p, idx) => (
                <div key={idx} className="bg-white/[0.02] p-4 rounded-xl border border-white/5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1.5">
                    <strong className="text-white font-semibold text-sm">{p.title}</strong>
                    <span className="text-[11px] font-mono-code text-cyan-400">{p.tags.slice(0, 4).join(' • ')}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-light mb-2">
                    {p.description}
                  </p>
                  {p.features && (
                    <ul className="list-disc list-inside text-[11px] text-slate-400 space-y-1">
                      {p.features.slice(0, 2).map((f, fIdx) => (
                        <li key={fIdx}>{f}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Trainings */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h2 className="text-xs font-mono-code font-bold uppercase tracking-widest text-cyan-400 mb-3 border-b border-cyan-500/30 pb-1">
                Certifications
              </h2>
              <div className="space-y-2 text-xs">
                {certificationsData.map((c, idx) => (
                  <div key={idx} className="flex justify-between items-start">
                    <span className="text-slate-200">{c.title}</span>
                    <span className="text-cyan-400 font-mono-code text-[11px]">{c.code}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xs font-mono-code font-bold uppercase tracking-widest text-cyan-400 mb-3 border-b border-cyan-500/30 pb-1">
                Honors & Training
              </h2>
              <div className="space-y-2 text-xs text-slate-300">
                <div>• <strong>2nd Rank</strong> – GLA ML Manthan 2.0</div>
                <div>• <strong>BridgeLabz Capgemini Program</strong> – Core Java & DSA</div>
                <div>• <strong>JOVAC Internship Program</strong> – AI & ML (Completed)</div>
                <div>• <strong>Microsoft × ByteXL Training</strong> – Azure Data (Completed)</div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ResumeModal;
