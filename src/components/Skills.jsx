import React from 'react';
import { FiAward } from 'react-icons/fi';

export default function Skills() {
  const skillsData = {
    "Languages": ["Java", "JavaScript (ES6+)", "SQL", "HTML5 / CSS3"],
    "Frontend": ["React.js", "Redux Toolkit", "Bootstrap", "Tailwind CSS", "Axios"],
    "Backend Core": ["Node.js", "Express.js", "Spring Boot", "RESTful Architecture"],
    "Infrastructure & Tools": ["MySQL DB", "MongoDB", "Git / GitHub", "Postman API", "Jira System"]
  };

  return (
    <section id="skills" className="scroll-mt-28">
      <div className="flex items-center gap-3.5 mb-12">
        <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
          <FiAward size={22} />
        </div>
        <h2 className="text-3xl font-bold tracking-tight">Competency Index</h2>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
        {Object.entries(skillsData).map(([category, items]) => (
          <div key={category} className="p-6 rounded-2xl bg-gradient-to-b from-slate-900/50 to-slate-900/20 border border-slate-800/50 hover:border-slate-700/40 transition-colors duration-300">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 border-b border-slate-800/60 pb-2">
              {category}
            </h3>
            <div className="flex flex-col gap-2.5">
              {items.map((item, i) => (
                <div key={i} className="flex items-center gap-2 group cursor-default">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500/40 group-hover:bg-teal-400 transition-colors" />
                  <span className="text-sm font-medium text-slate-300 group-hover:text-slate-100 transition-colors">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}