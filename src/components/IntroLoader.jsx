import React, { useState, useEffect } from 'react';

const IntroLoader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsFading(true);
            setTimeout(() => {
              if (onComplete) onComplete();
            }, 600);
          }, 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15 + 10);
      });
    }, 90);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030712] transition-opacity duration-700 ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Background radial glow */}
      <div className="absolute w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center max-w-sm px-6 text-center">
        {/* Terminal status line */}
        <div className="text-[11px] font-mono-code text-cyan-400 tracking-widest uppercase mb-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span>System Initializing</span>
        </div>

        {/* Name */}
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading mb-2">
          Dheeraj <span className="text-gradient-cyan">Yadav</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xs font-mono-code text-purple-300 tracking-wider uppercase mb-8">
          AI/ML Student • Software Developer
        </p>

        {/* Loading Bar */}
        <div className="w-56 h-1.5 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-white/10 mb-3">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full transition-all duration-150 shadow-[0_0_12px_#00f5d4]"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>

        {/* Percentage */}
        <span className="text-[11px] font-mono-code text-slate-400">
          {Math.min(progress, 100)}% LOADED
        </span>
      </div>
    </div>
  );
};

export default IntroLoader;
