import "/src/index.css";
import { experiences } from "../../db";

function Experience() {
  return (
    <div className="py-12 sm:py-16 px-5 sm:px-10 lg:px-12 relative">
      {/* Section Header */}
      <div className="flex flex-col mb-10">
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-secondColor dark:text-cyan-400 uppercase mb-2">
          <span className="w-8 h-[2px] bg-cyan-500"></span>
          <span>// 05. Experience</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-textColor tracking-tight">
          Work Experience & Roles
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="p-6 sm:p-7 rounded-3xl bg-white/90 dark:bg-slate-800/40 border border-slate-200/90 dark:border-cardBorder hover:border-cyan-500/40 flex flex-col justify-between transition-all duration-300 group shadow-xs"
          >
            <div>
              {/* Header Meta */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20">
                  <i className="fa-regular fa-clock text-[10px]"></i>
                  {exp.duration}
                </span>
                <span className="text-xs font-mono font-medium text-slate-700 dark:text-slate-300 px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 shadow-xs">
                  Role #{index + 1}
                </span>
              </div>

              {/* Title & Organization */}
              <h3 className="text-lg sm:text-xl font-bold font-heading text-textColor mb-1 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                {exp.role}
              </h3>
              <h4 className="text-xs sm:text-sm font-semibold text-secondColor dark:text-cyan-400 mb-4 flex items-center gap-2">
                <i className="fa-solid fa-briefcase text-xs text-textMuted"></i>
                {exp.organization}
              </h4>

              {/* Details List */}
              <ul className="space-y-2 text-textMuted text-xs sm:text-sm mb-6">
                {exp.details.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 leading-snug">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-500 dark:bg-cyan-400 flex-shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Accent */}
            <div className="pt-4 border-t border-slate-200 dark:border-cardBorder flex items-center justify-between text-xs text-textMuted">
              <span className="font-semibold text-textColor flex items-center gap-1.5">
                <i className="fa-solid fa-check text-emerald-500 text-xs"></i> Verified Track Record
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Experience;
