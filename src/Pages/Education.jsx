import "/src/index.css";
import { education } from "../../db";

function Education() {
  return (
    <div className="py-12 sm:py-16 px-5 sm:px-10 lg:px-12 relative">
      {/* Section Header */}
      <div className="flex flex-col mb-10">
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-secondColor dark:text-cyan-400 uppercase mb-2">
          <span className="w-8 h-[2px] bg-cyan-500"></span>
          <span>// 04. Academic Background</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-textColor tracking-tight">
          Education & Professional Training
        </h2>
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Glowing timeline vertical connector */}
        <div className="absolute left-4 sm:left-6 top-3 bottom-3 w-[2px] bg-gradient-to-b from-cyan-500 via-blue-500 to-orange-500 opacity-60"></div>

        <div className="space-y-6 sm:space-y-8">
          {education.map((item) => (
            <div key={item.id} className="relative pl-12 sm:pl-16 group">
              {/* Timeline Node Icon */}
              <div className="absolute left-1 sm:left-3 top-2 w-6 h-6 rounded-full bg-slate-900 border-2 border-cyan-400 flex items-center justify-center text-cyan-400 text-xs shadow-glowCyan group-hover:scale-125 transition-transform duration-300">
                <i className={`${item.icon} text-[10px]`}></i>
              </div>

              {/* Card Container */}
              <div className="p-6 sm:p-7 rounded-3xl bg-white/90 dark:bg-slate-800/40 border border-slate-200/90 dark:border-cardBorder hover:border-cyan-500/40 transition-all duration-300 relative overflow-hidden shadow-xs">
                {/* Gradient left accent */}
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-cyan-500 to-blue-600"></div>

                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-secondColor dark:text-cyan-400 border border-cyan-500/20">
                    <i className="fa-regular fa-calendar-check text-[11px]"></i>
                    {item.period}
                  </span>

                  {item.status && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      {item.status}
                    </span>
                  )}
                </div>

                <h3 className="text-lg sm:text-2xl font-bold font-heading text-textColor mb-1">
                  {item.title}
                </h3>

                <h4 className="text-xs sm:text-sm font-semibold text-secondColor dark:text-cyan-400 mb-3 flex items-center gap-2">
                  <i className="fa-solid fa-building-columns text-xs text-textMuted"></i>
                  {item.institution}
                </h4>

                <p className="text-textMuted text-xs sm:text-sm sm:text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Education;
