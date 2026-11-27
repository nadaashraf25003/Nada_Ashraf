import "/src/index.css";

function Aboutme() {
  const stats = [
    {
      number: "Excellent",
      label: "Cumulative Grade",
      subtext: "Shoubra Faculty of Eng.",
      icon: "fa-solid fa-graduation-cap",
      color: "from-cyan-500 to-blue-600",
    },
    {
      number: "14+",
      label: "Engineered Projects",
      subtext: "RTL, ASIC & Full-Stack",
      icon: "fa-solid fa-microchip",
      color: "from-blue-600 to-indigo-600",
    },
    {
      number: "3+",
      label: "Years Experience",
      subtext: "Teaching & Development",
      icon: "fa-solid fa-code-branch",
      color: "from-orange-500 to-rose-500",
    },
    {
      number: "12+",
      label: "Diplomas & Certs",
      subtext: "Digital IC (ASIC), TechMaster, ITI, Gig",
      icon: "fa-solid fa-award",
      color: "from-emerald-500 to-teal-600",
    },
  ];

  const pillars = [
    {
      title: "Digital IC & RTL Design",
      desc: "Verilog HDL, VHDL, FSMs, Multi-Clock Domains, Sync/Async FIFOs, Low-Power Gating.",
      icon: "fa-solid fa-microchip",
    },
    {
      title: "ASIC & Verification Flow",
      desc: "Synopsys Design Compiler, SpyGlass (Lint/CDC/RDC), Formality, ModelSim/Questa, STA.",
      icon: "fa-solid fa-gears",
    },
    {
      title: "Full-Stack Development",
      desc: "React, Vite, ASP.NET Core, C#, SQL Server, JWT Auth, RESTful APIs.",
      icon: "fa-solid fa-server",
    },
    {
      title: "Embedded & Hardware",
      desc: "8051 Microcontroller, Embedded C, UART Protocols, MATLAB, ADS/HFSS.",
      icon: "fa-solid fa-plug",
    },
  ];

  return (
    <section className="py-16 px-6 sm:px-10 lg:px-12 relative">
      {/* Section Header */}
      <div className="flex flex-col mb-12">
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-secondColor dark:text-cyan-400 uppercase mb-2">
          <span className="w-8 h-[2px] bg-cyan-500"></span>
          <span>About Me</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-textColor">
          Engineering Background & Focus
        </h2>
      </div>

      {/* Main Glass Bio Card */}
      <div className="glass-card rounded-2xl p-6 sm:p-8 lg:p-10 border border-cardBorder shadow-xl mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4 text-textMuted leading-relaxed text-base sm:text-lg">
            <p>
              I’m <span className="text-textColor font-bold">Nada Ashraf</span>, a fourth-year{" "}
              <span className="text-secondColor dark:text-cyan-400 font-semibold">
                Communication & Electronics Engineering
              </span>{" "}
              student at Shoubra Faculty of Engineering, Benha University (Cumulative Grade:{" "}
              <span className="text-emerald-500 font-bold">Excellent</span>).
            </p>
            <p>
              In hardware engineering, I specialize in{" "}
              <span className="text-textColor font-semibold">Digital IC Design and RTL Engineering</span>,
              having completed an intensive diploma covering the complete RTL-to-GDS ASIC flow. My work
              includes designing low-power multi-clock digital systems, UART controllers, single-cycle 32-bit
              processors, hardware arbiters, and AES-128 cryptographic engines using{" "}
              <span className="text-textColor font-semibold">Verilog HDL, VHDL, Synopsys Design Compiler, SpyGlass, and Formality</span>.
            </p>
            <p>
              In software engineering, I build enterprise full-stack applications with{" "}
              <span className="text-textColor font-semibold">React, .NET / ASP.NET Core, and SQL Server</span>.
              I also serve as a <span className="text-orange-500 font-semibold">Web Development Instructor</span> and
              have trained as an ICPC Competitive Programmer solving algorithmic problems.
            </p>
          </div>

          {/* Social Quick Bar on right */}
          <div className="lg:col-span-4 glass-card p-5 rounded-xl border border-cardBorder flex flex-col justify-between h-full bg-slate-50/50 dark:bg-slate-900/50">
            <div>
              <h3 className="text-sm font-bold font-heading uppercase tracking-wider text-textColor mb-3">
                Let's Connect
              </h3>
              <p className="text-xs text-textMuted mb-4">
                Open to Digital IC / RTL internships, Full-Stack engineering, and hardware roles.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href="https://www.linkedin.com/in/nada-ashraf-386223287/"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-textMuted hover:text-blue-500 hover:bg-blue-500/10 transition-colors"
                title="LinkedIn"
              >
                <i className="fa-brands fa-linkedin-in text-base"></i>
              </a>
              <a
                href="https://github.com/nadaashraf25003"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-textMuted hover:text-cyan-400 hover:bg-cyan-500/10 transition-colors"
                title="GitHub"
              >
                <i className="fa-brands fa-github text-base"></i>
              </a>
              <a
                href="https://wa.me/201143942227"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-textMuted hover:text-emerald-500 hover:bg-emerald-500/10 transition-colors"
                title="WhatsApp"
              >
                <i className="fa-brands fa-whatsapp text-base"></i>
              </a>
              <a
                href="mailto:nadanadaashraf25@gmail.com"
                className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-textMuted hover:text-orange-500 hover:bg-orange-500/10 transition-colors"
                title="Email"
              >
                <i className="fa-solid fa-envelope text-base"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Core Competencies Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
        {pillars.map((p, i) => (
          <div
            key={i}
            className="glass-card p-5 rounded-xl border border-cardBorder hover:border-cyan-500/40 transition-all duration-300 group"
          >
            <div className="w-10 h-10 rounded-lg bg-cyan-500/10 dark:bg-cyan-500/20 text-secondColor dark:text-cyan-400 flex items-center justify-center text-lg mb-3 group-hover:scale-110 transition-transform">
              <i className={p.icon}></i>
            </div>
            <h3 className="font-heading font-bold text-textColor text-sm mb-1">
              {p.title}
            </h3>
            <p className="text-xs text-textMuted leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>

      {/* Animated Stats Numbers Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className="glass-card rounded-2xl p-5 sm:p-6 border border-cardBorder text-center hover:scale-[1.03] transition-all duration-300 group"
          >
            <div className="inline-flex p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-textColor mb-3 group-hover:rotate-6 transition-transform">
              <i className={`${item.icon} text-lg text-secondColor dark:text-cyan-400`}></i>
            </div>
            <div
              className={`text-2xl sm:text-3xl font-extrabold font-heading bg-gradient-to-r ${item.color} bg-clip-text text-transparent mb-1`}
            >
              {item.number}
            </div>
            <div className="font-bold text-sm text-textColor">{item.label}</div>
            <div className="text-xs text-textMuted mt-0.5">{item.subtext}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Aboutme;
