import "/src/index.css";
import { skills } from "../../db";
import { useState } from "react";

function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Digital IC & RTL",
    "Programming",
    "Web & Backend",
    "Tools & Hardware",
  ];

  const filteredSkills = skills.filter((item) => {
    if (activeCategory === "All") return true;
    return item.category === activeCategory;
  });

  return (
    <div className="py-12 sm:py-16 px-5 sm:px-10 lg:px-12 relative">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-secondColor dark:text-cyan-400 uppercase mb-2">
            <span className="w-8 h-[2px] bg-cyan-500"></span>
            <span>// 03. Technical Toolkit</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-textColor tracking-tight">
            Skills & Core Competencies
          </h2>
        </div>

        <span className="text-xs font-mono font-semibold text-textMuted">
          {filteredSkills.length} Technologies Indexed
        </span>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
              activeCategory === category
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/25"
                : "bg-white dark:bg-slate-800/80 text-textMuted hover:text-textColor hover:bg-slate-100 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-cardBorder shadow-xs"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
        {filteredSkills.map((item) => (
          <div
            key={item.name}
            className="p-4 sm:p-5 rounded-2xl bg-white/90 dark:bg-slate-800/40 border border-slate-200/90 dark:border-cardBorder flex flex-col items-center justify-center text-center gap-2.5 hover:-translate-y-1.5 hover:border-cyan-500/50 hover:shadow-lg transition-all duration-300 group cursor-pointer shadow-xs"
          >
            <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-cardBorder flex items-center justify-center text-2xl text-cyan-500 dark:text-cyan-400 group-hover:scale-110 group-hover:text-cyan-400 transition-all duration-300 shadow-xs">
              <i className={item.icon}></i>
            </div>

            <div>
              <h3 className="font-heading font-bold text-xs sm:text-sm text-textColor tracking-wide">
                {item.name}
              </h3>
              <span className="text-[10px] text-textMuted uppercase tracking-wider font-semibold">
                {item.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;
