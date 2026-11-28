import "/src/index.css";
import { services } from "../../db";

function Services() {
  return (
    <div className="py-12 sm:py-16 px-5 sm:px-10 lg:px-12 relative">
      {/* Section Header */}
      <div className="flex flex-col mb-10">
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-secondColor dark:text-cyan-400 uppercase mb-2">
          <span className="w-8 h-[2px] bg-cyan-500"></span>
          <span>// 06. Services & Solutions</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-textColor tracking-tight">
          What I Can Build & Architect
        </h2>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="p-6 sm:p-7 rounded-3xl bg-white/90 dark:bg-slate-800/40 border border-slate-200/90 dark:border-cardBorder hover:border-cyan-500/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group shadow-xs"
          >
            <div>
              {/* Window Dots & Index */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                </div>
                <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-900/60 px-2.5 py-0.5 rounded-md border border-slate-200 dark:border-white/10 shadow-xs">
                  0{service.id}
                </span>
              </div>

              {/* Service Icon */}
              <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-cyan-500/10 text-2xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-cyan-500/20 transition-all duration-300">
                <span>{service.icon}</span>
              </div>

              {/* Title & Description */}
              <h3 className="text-lg sm:text-xl font-bold font-heading text-textColor mb-2 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-textMuted text-xs sm:text-sm leading-relaxed mb-6">
                {service.description}
              </p>
            </div>

            {/* Inquire Link */}
            <a
              href="https://wa.me/201143942227"
              target="_blank"
              rel="noopener noreferrer"
              className="pt-4 border-t border-slate-200 dark:border-cardBorder flex items-center justify-between group-hover:border-cyan-500/30 transition-colors"
            >
              <span className="text-xs font-semibold text-secondColor dark:text-cyan-400">
                Discuss Specifications
              </span>
              <i className="fa-solid fa-arrow-right-long text-xs text-secondColor dark:text-cyan-400 transform group-hover:translate-x-1 transition-transform"></i>
            </a>
          </div>
        ))}
      </div>

      {/* Direct CTA */}
      <div className="mt-10 text-center">
        <a
          href="https://wa.me/201143942227"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          <i className="fa-brands fa-whatsapp text-lg"></i>
          <span>Let's Discuss Your Project on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}

export default Services;
