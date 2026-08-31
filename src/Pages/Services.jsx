import "/src/index.css";
import { services } from "../../db";

function Services() {
  return (
    <section className="py-16 px-6 sm:px-10 lg:px-12 relative">
      {/* Section Header */}
      <div className="flex flex-col mb-12">
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-secondColor dark:text-cyan-400 uppercase mb-2">
          <span className="w-8 h-[2px] bg-cyan-500"></span>
          <span>Services & Solutions</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-textColor">
          What I Can Build For You
        </h2>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="glass-card rounded-2xl p-6 sm:p-7 border border-cardBorder hover:border-cyan-500/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              {/* Card Window Top Header Dots */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                </div>
                <span className="text-xs font-mono font-semibold text-textMuted bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 rounded">
                  0{service.id}
                </span>
              </div>

              {/* Service Icon */}
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 dark:bg-cyan-500/20 text-2xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-cyan-500/25 transition-all duration-300">
                <span>{service.icon}</span>
              </div>

              {/* Title & Description */}
              <h3 className="text-xl font-bold font-heading text-textColor mb-2.5 group-hover:text-secondColor dark:group-hover:text-cyan-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-textMuted text-sm leading-relaxed mb-6">
                {service.description}
              </p>
            </div>

            {/* Inquire Link */}
            <div className="pt-4 border-t border-cardBorder flex items-center justify-between">
              <span className="text-xs font-semibold text-secondColor dark:text-cyan-400 group-hover:underline">
                Discuss Project →
              </span>
              <i className="fa-solid fa-arrow-right-long text-xs text-secondColor dark:text-cyan-400 transform group-hover:translate-x-1 transition-transform"></i>
            </div>
          </div>
        ))}
      </div>

      {/* Direct CTA */}
      <div className="mt-12 text-center">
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
    </section>
  );
}

export default Services;
