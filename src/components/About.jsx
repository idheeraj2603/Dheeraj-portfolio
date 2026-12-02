import React from 'react';
import { 
  Brain, 
  Sparkles, 
  Layers, 
  Terminal, 
  ShieldCheck, 
  Cloud, 
  Code, 
  Target,
  GraduationCap,
  MapPin,
  CheckCircle2
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const About = () => {
  const pillars = [
    {
      icon: Sparkles,
      title: "Generative AI & RAG",
      color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30",
      description: "Building Retrieval-Augmented Generation applications using LangChain, vector search, ChromaDB, FAISS, and Groq LLaMA models."
    },
    {
      icon: Brain,
      title: "Deep Learning & Vision",
      color: "text-purple-400 bg-purple-500/10 border-purple-500/30",
      description: "Exploring deep learning and computer vision through practical projects, including camera-based Indian Sign Language recognition using keypoints, GCN/ST-GCN, and Transformer-based text generation."
    },
    {
      icon: Cloud,
      title: "Azure & Backend Development",
      color: "text-blue-400 bg-blue-500/10 border-blue-500/30",
      description: "Earned Microsoft Azure Fundamentals (AZ-900), Azure AI Fundamentals (AI-900), and Azure Data Fundamentals (DP-900) certifications. Built backend APIs using FastAPI and Flask."
    },
    {
      icon: Code,
      title: "DSA & Software Engineering",
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
      description: "Completed Core Java and problem-solving training through the BridgeLabz–Capgemini program, and continue practising Data Structures and Algorithms."
    }
  ];

  const highlights = [
    "B.Tech Computer Science (AI & ML) at GLA University",
    "Microsoft Certified in Azure Fundamentals, AI Fundamentals & Data Fundamentals",
    "2nd Rank in GLA ML Manthan 2.0 Open Hackathon",
    "Project experience with RAG, LangChain, ChromaDB & FAISS",
    "Completed BridgeLabz–Capgemini Core Java & DSA training",
    "Completed JOVAC and Microsoft × ByteXL training programs"
  ];

  return (
    <section id="about" className="relative py-24 bg-[#050914] overflow-hidden">
      {/* Decorative background glows */}
      <div className="absolute top-1/2 -left-48 w-80 h-80 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono-code uppercase tracking-widest mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>01 // About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-heading tracking-tight">
            Bridging Theory with <span className="text-gradient-cyan">Applied AI Engineering</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-4" />
        </div>

        {/* Story & Background Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <h3 className="text-2xl font-bold text-white font-heading">
              Computer Science Student | AI, ML & Data Science
            </h3>
            
            <p className="text-slate-300 text-base leading-relaxed">
              I am a Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning at <strong className="text-white">GLA University, Mathura</strong>. I am interested in Data Science, Machine Learning, Deep Learning, and Generative AI, and enjoy building practical applications that address real-world problems.
            </p>

            <p className="text-slate-300 text-base leading-relaxed">
              Through projects such as <span className="text-cyan-300 font-medium">FinDoc Analyzer</span>, a conversational agent with long-term memory, and <span className="text-purple-300 font-medium">SignTalk AI</span>, I have explored RAG pipelines, vector databases, computer vision, graph-based learning, and Transformer models.
            </p>

            <p className="text-slate-300 text-base leading-relaxed">
              My technical foundation includes <strong className="text-white">Python, Java, SQL, data analysis tools, machine learning libraries, and Microsoft Azure</strong>. I continue to strengthen my knowledge through coursework, certifications, and hands-on projects.
            </p>

            {/* Quick Details Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Cards Column: Quick Information Hub */}
          <div className="lg:col-span-5">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/20 relative shadow-2xl">
              <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6">
                <div>
                  <h4 className="text-lg font-bold text-white font-heading">Dheeraj Yadav</h4>
                  <p className="text-xs text-cyan-300 font-mono-code">AI & ML Student • Mathura, India</p>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-300 font-bold">
                  DY
                </div>
              </div>

              <div className="space-y-4 text-xs">
                <div className="flex items-center justify-between py-2 border-b border-white/5">
                  <span className="text-slate-400 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-purple-400" /> Current Degree:
                  </span>
                  <span className="text-white font-semibold">B.Tech CSE (AI & ML)</span>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-white/5">
                  <span className="text-slate-400 flex items-center gap-2">
                    <Target className="w-4 h-4 text-cyan-400" /> Academic CGPA:
                  </span>
                  <span className="text-cyan-300 font-mono-code font-bold">7.93 / 10</span>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-white/5">
                  <span className="text-slate-400 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-pink-400" /> Primary Location:
                  </span>
                  <span className="text-white font-medium">Mathura / Lucknow, India</span>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-white/5">
                  <span className="text-slate-400 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" /> Work Eligibility:
                  </span>
                  <span className="text-emerald-400 font-medium">Open to Internship Opportunities</span>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-2xl bg-slate-900/60 border border-white/5 text-center">
                <div className="text-[11px] text-slate-400 font-mono-code uppercase mb-1">
                  Ready to collaborate?
                </div>
                <a
                  href="#contact"
                  className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center justify-center gap-1 group"
                >
                  <span>Drop a message or schedule a call</span>
                  <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="glass-card p-6 rounded-2xl flex flex-col justify-between group hover:border-cyan-500/40 relative"
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-5 ${pillar.color} group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2 font-heading">
                    {pillar.title}
                  </h4>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default About;
