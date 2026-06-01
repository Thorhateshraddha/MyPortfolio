import React from 'react';
import { FaBriefcase, FaBuilding, FaCalendarAlt } from 'react-icons/fa';

export default function Experience() {
  const experienceData = [
    {
      role: "Full Stack Developer (MERN Stack)",
      company: "ZigTex",
      period: "2025 - Present",
      points: [
        "Architecting backend systems inside active live production applications utilizing Node.js, Express.js, and MongoDB[cite: 1].",
        "Engineered, refactored, and maintained production-critical RESTful configurations orchestrating target email campaign delivery engines[cite: 1].",
        "Implemented complex application flow handling core campaign components, mailbox pipelines, custom dispatch schedulers, and multi-tenant parsing frameworks[cite: 1].",
        "Integrated reactive web dashboards alongside scalable Node components ensuring real-time operational data Sync[cite: 1].",
        "Participated directly in continuous integrations, delivering live patches and build stabilization under high-stakes environments[cite: 1]."
      ]
    },
    {
      role: "Full Stack Developer Intern",
      company: "NNB Technologies, Pune",
      period: "2025",
      points: [
        "Contributed production infrastructure updates directly into a commercial customer portal (perfectoder.in) using React ecosystems[cite: 1].",
        "Composed optimized relational SQL querying processes to dramatically reduce structural API processing delays[cite: 1].",
        "Collaborated closely within high-velocity Agile scrums ensuring feature delivery adhered perfectly to target iteration roadmaps[cite: 1]."
      ]
    }
  ];

  return (
    <section id="experience" className="scroll-mt-28">
      <div className="flex items-center gap-3.5 mb-12">
        <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
          <FaBriefcase size={22} />
        </div>
        <h2 className="text-3xl font-bold tracking-tight">Professional Path</h2>
      </div>

      <div className="relative border-l-2 border-slate-800/80 ml-4 pl-8 space-y-14">
        {experienceData.map((job, idx) => (
          <div key={idx} className="relative group">
            {/* Timeline node icon interaction */}
            <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-[#0b0f19] border-2 border-slate-700 group-hover:border-teal-400 transition-colors duration-300 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-slate-700 group-hover:bg-teal-400 transition-colors duration-300" />
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/60 hover:border-slate-700/50 hover:bg-slate-900/60 transition-all duration-300 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-100 group-hover:text-teal-300 transition-colors">{job.role}</h3>
                  <div className="flex items-center gap-2 mt-2 text-sm text-slate-400 font-medium">
                    <FaBuilding size={14} className="text-teal-500/70" />
                    <span>{job.company}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800/40 border border-slate-700/40 text-xs font-mono text-slate-400">
                  <FaCalendarAlt size={12} />
                  {job.period}
                </div>
              </div>
              
              <ul className="mt-5 space-y-3 text-slate-400 list-none pl-0 text-sm leading-relaxed">
                {job.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-teal-400 font-bold mt-0.5">▹</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}