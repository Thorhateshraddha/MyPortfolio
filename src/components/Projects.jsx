import React from 'react';
import { FaCode, FaFolder } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

export default function Projects() {
  const projectsData = [
    {
      title: "Email Automation Engine",
      subtitle: "Scalable Campaign Router",
      tech: ["Node.js", "Express", "MongoDB", "React", "OAuth 2.0", "Gmail API"],
      desc: "An enterprise-grade orchestration app enabling automated outbounding through personalized, native-provider linked authentications[cite: 1]. Features high-scale scheduling, interactive onboarding trees, and real-time open-and-reply monitors[cite: 1]."
    },
    {
      title: "DevConnect Hub",
      subtitle: "Developer Network Application",
      tech: ["React.js", "Node.js", "Express", "MySQL", "JWT", "Tailwind CSS"],
      desc: "Social environment architecture delivering secure encrypted authorization gateways for engineering network spaces[cite: 1]. Implements advanced relational indexing logic to rapidly dispatch nested query responses[cite: 1]."
    },
    {
      title: "Tech Hub Secure Portal",
      subtitle: "Administrative Gateway",
      tech: ["HTML5", "Tailwind", "JavaScript", "Node.js", "MySQL Engine"],
      desc: "Robust web registration utility embedded with parameter security measures explicitly engineered to prevent relational code inject exploits[cite: 1]. Ships complete with analytical insights control panels[cite: 1]."
    }
  ];

  return (
    <section id="projects" className="scroll-mt-28">
      <div className="flex items-center gap-3.5 mb-12">
        <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
          <FaCode size={22} />
        </div>
        <h2 className="text-3xl font-bold tracking-tight">Technical Proofs</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {projectsData.map((proj, idx) => (
          <div key={idx} className="group p-6 rounded-2xl bg-slate-900/30 border border-slate-800/80 hover:border-slate-700/60 hover:bg-slate-900/60 transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1 shadow-md relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-teal-500/0 via-teal-500/40 to-teal-500/0 opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div>
              <div className="flex justify-between items-center text-slate-400 mb-5">
                <FaFolder size={24} className="text-teal-400/80 group-hover:text-teal-400 transition-colors" />
                <FiExternalLink size={16} className="hover:text-teal-400 cursor-pointer transition-colors" />
              </div>
              
              <h3 className="text-xl font-bold text-slate-100 group-hover:text-teal-300 transition-colors duration-200">{proj.title}</h3>
              <p className="text-xs font-semibold text-teal-400/90 tracking-widest uppercase mt-1">{proj.subtitle}</p>
              <p className="text-slate-400 text-sm mt-4 leading-relaxed font-normal">{proj.desc}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-1.5">
              {proj.tech.map((t, i) => (
                <span key={i} className="text-[11px] font-mono bg-slate-950 px-2.5 py-1 rounded-md text-slate-400 border border-slate-800/60">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}