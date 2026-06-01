import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import emailjs from '@emailjs/browser';

export default function App() {
  return (
    <div className="relative min-h-screen">
      {/* Ambient background gradients */}
      <div className="glow-bg" />
      
      <Navbar />
      
      <main className="max-w-5xl mx-auto px-6 space-y-32 pb-32">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
      </main>

      <footer className="border-t border-slate-800/40 bg-slate-950/20 backdrop-blur-sm text-center py-8 text-xs text-slate-500 tracking-wider">
        <p>© 2026 Shraddha Thorhate. Engineered with React & Tailwind CSS.</p>
      </footer>
    </div>
  );
}