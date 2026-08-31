import "/src/index.css";
import { education } from "../../db";

function Education() {
  return (
    <section className="py-16 px-6 sm:px-10 lg:px-12 relative">
      {/* Section Header */}
      <div className="flex flex-col mb-12">
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-secondColor dark:text-cyan-400 uppercase mb-2">
          <span className="w-8 h-[2px] bg-cyan-500"></span>
          <span>Education & Professional Training</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-textColor">
          Academic Background
        </h2>
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Glowing timeline bar */}
        <div className="absolute left-4 sm:left-6 top-3 bottom-3 w-[2px] bg-gradient-to-b from-cyan-500 via-blue-500 to-orange-500 opacity-60"></div>

        <div className="space-y-8">
          {education.map((item, index) => (
            <div key={item.id} className="relative pl-12 sm:pl-16 group">
              {/* Timeline Node Icon */}
              <div className="absolute left-1.5 sm:left-3.5 top-1.5 w-6 h-6 rounded-full bg-slate-900 border-2 border-cyan-400 flex items-center justify-center text-cyan-400 text-xs shadow-glowCyan group-hover:scale-125 transition-transform duration-300">
                <i className={`${item.icon} text-[10px]`}></i>
              </div>

              {/* Card Container */}
              <div className="glass-card rounded-2xl p-6 sm:p-7 border border-cardBorder hover:border-cyan-500/40 transition-all duration-300 relative overflow-hidden">
                {/* Gradient left accent */}
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-cyan-500 to-blue-600"></div>

                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-secondColor dark:text-cyan-400 border border-cyan-500/20">
                    <i className="fa-regular fa-calendar-check text-[11px]"></i>
                    {item.period}
                  </span>

                  {item.status && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-textMuted border border-cardBorder">
                      {item.status}
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold font-heading text-textColor mb-1">
                  {item.title}
                </h3>

                <h4 className="text-sm sm:text-base font-semibold text-secondColor dark:text-cyan-400 mb-3 flex items-center gap-2">
                  <i className="fa-solid fa-building-columns text-xs text-textMuted"></i>
                  {item.institution}
                </h4>

                <p className="text-textMuted text-sm sm:text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
