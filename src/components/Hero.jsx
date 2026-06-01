import React, { useState } from 'react';
import { FiMail, FiArrowUpRight } from "react-icons/fi";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import ContactModel from './ContactModel';

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <header className="pt-24 md:pt-32 text-center md:text-left md:flex items-center justify-between gap-12 relative">
        {/* Decorative Blur Object */}
        <div className="absolute -top-10 left-1/3 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />

        <div className="max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-semibold tracking-wide uppercase mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" /> Available for Opportunities
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-none text-slate-100">
            Hi, I'm <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent drop-shadow-sm">
              Shraddha Thorhate
            </span>
          </h1>
          
          <p className="mt-6 text-lg sm:text-xl text-slate-300 font-medium tracking-wide">
            Full Stack Developer <span className="text-teal-400">/</span> MERN & Java Enterprise
          </p>
          
          <p className="mt-4 text-slate-400 leading-relaxed max-w-xl text-base sm:text-md">
            I architecture high-performance backend layers, design secure RESTful workflows, and construct deep, responsive user interfaces. Proven track record handling features on active production deployments.
          </p>
          
          {/* Interaction Elements */}
          <div className="mt-10 flex flex-wrap justify-center md:justify-start gap-4">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="group inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 px-6 py-3 rounded-xl font-bold shadow-xl shadow-teal-500/10 hover:shadow-teal-400/20 transform hover:-translate-y-0.5 transition-all duration-200"
            >
              <FiMail size={18} /> Let's Connect 
              <FiArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
            
            <a href="https://www.linkedin.com/in/shraddha-thorhate-552985233" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-slate-800/60 hover:bg-slate-800 text-slate-200 px-6 py-3 rounded-xl font-semibold border border-slate-700/60 hover:border-slate-600 shadow-sm transform hover:-translate-y-0.5 transition-all duration-200">
              <FaLinkedin size={18} /> LinkedIn
            </a>
            
            <a href="https://github.com/Thorhateshraddha" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-slate-800/60 hover:bg-slate-800 text-slate-200 px-6 py-3 rounded-xl font-semibold border border-slate-700/60 hover:border-slate-600 shadow-sm transform hover:-translate-y-0.5 transition-all duration-200">
              <FaGithub size={18} /> GitHub
            </a>
          </div>
        </div>
      </header>
      
      <ContactModel isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}