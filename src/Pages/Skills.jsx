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
    <section className="py-16 px-6 sm:px-10 lg:px-12 relative">
      {/* Section Header */}
      <div className="flex flex-col mb-10">
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-secondColor dark:text-cyan-400 uppercase mb-2">
          <span className="w-8 h-[2px] bg-cyan-500"></span>
          <span>Technical Toolkit</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-textColor">
          Skills & Technologies
        </h2>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2.5 mb-10">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
              activeCategory === category
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/25"
                : "bg-slate-100 dark:bg-slate-800/80 text-textMuted hover:text-textColor hover:bg-slate-200 dark:hover:bg-slate-700/80 border border-cardBorder"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
        {filteredSkills.map((item) => (
          <div
            key={item.name}
            className="glass-card p-5 rounded-2xl border border-cardBorder flex flex-col items-center justify-center text-center gap-3 hover:-translate-y-1.5 hover:border-cyan-500/50 hover:shadow-glowCyan transition-all duration-300 group cursor-pointer"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 border border-cardBorder flex items-center justify-center text-2xl text-secondColor dark:text-cyan-400 group-hover:scale-110 group-hover:text-cyan-400 transition-all duration-300 shadow-sm">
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
    </section>
  );
}

export default Skills;
