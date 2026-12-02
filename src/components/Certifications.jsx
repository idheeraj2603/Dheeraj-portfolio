import React from 'react';
import { 
  Terminal, 
  Award, 
  ShieldCheck, 
  CheckCircle2, 
  Trophy, 
  Rocket, 
  Flame, 
  ExternalLink,
  Cloud
} from 'lucide-react';
import { certificationsData, achievementsData } from '../data/portfolioData';

const Certifications = () => {
  return (
    <section id="certifications" className="relative py-24 bg-[#030712] overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono-code uppercase tracking-widest mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>04 // Verified Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-heading tracking-tight">
            Industry <span className="text-gradient-cyan">Certifications & Honors</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mt-3 font-light">
            Microsoft Azure certifications and NPTEL course achievements, alongside academic and hackathon recognition.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-4" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {certificationsData.map((cert, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-6 sm:p-7 relative border border-white/10 hover:border-cyan-500/40 group overflow-hidden flex flex-col justify-between"
            >
              {/* Top Accent Gradient */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${cert.badgeColor}`} />

              <div>
                {/* Header row with badge and code */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center text-white font-bold text-xs shadow-lg">
                      <ShieldCheck className="w-6 h-6 text-cyan-300" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-cyan-400 font-mono-code">
                        {cert.issuer}
                      </span>
                      <div className="text-xs text-slate-400 font-mono-code">
                        Exam Code: {cert.code}
                      </div>
                    </div>
                  </div>

                  <span className="px-3 py-1 rounded-full text-xs font-mono-code font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                    {cert.date}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-white font-heading mb-3 group-hover:text-cyan-300 transition-colors">
                  {cert.title}
                </h3>

                {/* Description */}
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                  {cert.description}
                </p>
              </div>

              {/* Skills learned chips */}
              <div>
                <div className="text-[11px] font-mono-code text-slate-400 uppercase tracking-wider mb-2">
                  Key Domains Mastered:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cert.skillsLearned.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono-code bg-white/[0.03] border border-white/10 text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center -mt-8 mb-14">
          <a
            href="https://drive.google.com/drive/folders/13X7P7DHchIUKactOLqs8V5X7N2J4wR1S"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500 hover:text-slate-950 transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View All Certificates
          </a>
        </div>

        {/* Honors & Hackathon Achievements */}
        <div className="mt-8">
          <div className="flex items-center gap-3 mb-8">
            <Trophy className="w-5 h-5 text-amber-400" />
            <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Honors, Hackathons & Competitive Coding
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievementsData.map((item, idx) => {
              const icons = {
                Trophy: Trophy,
                Rocket: Rocket,
                Flame: Flame
              };
              const Icon = icons[item.icon] || Trophy;

              return (
                <div
                  key={idx}
                  className="glass-card rounded-2xl p-6 border border-white/10 hover:border-amber-400/40 group relative overflow-hidden"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>

                  <span className="text-[11px] font-mono-code text-amber-300 uppercase tracking-wider mb-1 block">
                    {item.organizer}
                  </span>

                  <h4 className="text-base font-bold text-white mb-2 font-heading">
                    {item.title}
                  </h4>

                  <p className="text-slate-400 text-xs leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Certifications;
