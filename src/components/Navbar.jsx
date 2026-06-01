import React from 'react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#0b0f19]/70 border-b border-slate-800/50 transitions-all duration-300">
      <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
        <span className="text-xl font-black bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent tracking-tight hover:scale-105 transition-transform cursor-pointer">
          Shraddha.dev
        </span>
        <div className="flex gap-8 text-sm font-medium text-slate-400">
          <a href="#experience" className="hover:text-teal-400 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-teal-400 hover:after:w-full after:transition-all after:duration-300 transition-colors">Experience</a>
          <a href="#projects" className="hover:text-teal-400 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-teal-400 hover:after:w-full after:transition-all after:duration-300 transition-colors">Projects</a>
          <a href="#skills" className="hover:text-teal-400 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-teal-400 hover:after:w-full after:transition-all after:duration-300 transition-colors">Skills</a>
        </div>
      </div>
    </nav>
  );
}