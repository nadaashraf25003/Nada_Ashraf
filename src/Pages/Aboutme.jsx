import "/src/index.css";

function Aboutme() {
  const stats = [
    {
      number: "Excellent",
      label: "Cumulative Grade",
      subtext: "Faculty of Eng., Shoubra",
      icon: "fa-solid fa-graduation-cap",
      color: "from-cyan-500 to-blue-600",
      accent: "text-cyan-600 dark:text-cyan-400",
    },
    {
      number: "14+",
      label: "Engineered Projects",
      subtext: "RTL, ASIC & Full-Stack",
      icon: "fa-solid fa-microchip",
      color: "from-blue-600 to-indigo-600",
      accent: "text-blue-600 dark:text-blue-400",
    },
    {
      number: "3+",
      label: "Years Experience",
      subtext: "Instruction & Development",
      icon: "fa-solid fa-chalkboard-user",
      color: "from-orange-500 to-rose-500",
      accent: "text-orange-600 dark:text-orange-400",
    },
    {
      number: "12+",
      label: "Diplomas & Certs",
      subtext: "ASIC, TechMaster, ITI, Gig",
      icon: "fa-solid fa-award",
      color: "from-emerald-500 to-teal-600",
      accent: "text-emerald-600 dark:text-emerald-400",
    },
  ];

  const pillars = [
    {
      title: "Digital IC & RTL Design",
      desc: "Architecting synthesizable hardware in Verilog HDL & VHDL: Multi-Clock Domain FSMs, Synchronous/Asynchronous FIFOs with Gray coding, Low-Power Clock Gating.",
      icon: "fa-solid fa-microchip",
      tags: ["Verilog", "VHDL", "CDC/RDC", "FSM Architecture"],
      color: "from-cyan-500/10 to-blue-500/5 dark:from-cyan-500/20 dark:to-blue-500/10",
      border: "hover:border-cyan-500/50",
      iconColor: "text-cyan-500 dark:text-cyan-400",
    },
    {
      title: "ASIC & Verification Flow",
      desc: "Full RTL-to-GDSII flow: Synopsys Design Compiler (Synthesis), SpyGlass (Lint/CDC), DFT Compiler (ATPG 99.65%), Formality (Equivalence), Encounter (PnR), PrimeTime PX.",
      icon: "fa-solid fa-gears",
      tags: ["Design Compiler", "SpyGlass", "DFT ATPG", "PnR Signoff"],
      color: "from-orange-500/10 to-amber-500/5 dark:from-orange-500/20 dark:to-amber-500/10",
      border: "hover:border-orange-500/50",
      iconColor: "text-orange-500 dark:text-orange-400",
    },
    {
      title: "Full-Stack Web Systems",
      desc: "Enterprise platforms built with .NET 10 / ASP.NET Core, C# 13, Clean Architecture, React 19, TypeScript, Tailwind CSS, Entity Framework Core, SQL Server, and JWT Auth.",
      icon: "fa-solid fa-layer-group",
      tags: [".NET 10", "React 19", "Clean Architecture", "SQL Server"],
      color: "from-blue-500/10 to-indigo-500/5 dark:from-blue-500/20 dark:to-indigo-500/10",
      border: "hover:border-blue-500/50",
      iconColor: "text-blue-500 dark:text-blue-400",
    },
    {
      title: "Embedded & Algorithmic Problem Solving",
      desc: "Low-level system programming (8051, Embedded C, UART, SPI, I2C) coupled with deep algorithmic foundations as an ICPC Competitive Programmer.",
      icon: "fa-solid fa-terminal",
      tags: ["ICPC", "Embedded C", "8051", "Protocols"],
      color: "from-emerald-500/10 to-teal-500/5 dark:from-emerald-500/20 dark:to-teal-500/10",
      border: "hover:border-emerald-500/50",
      iconColor: "text-emerald-500 dark:text-emerald-400",
    },
  ];

  return (
    <div className="py-12 sm:py-16 px-5 sm:px-10 lg:px-12 relative">
      {/* Section Header */}
      <div className="flex flex-col mb-10">
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-secondColor dark:text-cyan-400 uppercase mb-2">
          <span className="w-8 h-[2px] bg-cyan-500"></span>
          <span>// 01. Profile & Focus</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-textColor tracking-tight">
          Engineering Background & Core Focus
        </h2>
      </div>

      {/* Bento Grid: Bio Narrative & Quick Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-8">
        {/* Main Bio Card (8 Cols) */}
        <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-slate-800/40 border border-slate-200/90 dark:border-cardBorder space-y-4 text-textMuted text-sm sm:text-base leading-relaxed shadow-xs">
          <p>
            I’m <span className="text-textColor font-extrabold">Nada Ashraf</span>, a fourth-year{" "}
            <span className="text-secondColor dark:text-cyan-400 font-bold">
              Communication & Electronics Engineering
            </span>{" "}
            student at Shoubra Faculty of Engineering, Benha University, graduating with a cumulative grade of{" "}
            <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">Excellent</span>.
          </p>
          <p>
            In <span className="text-textColor font-bold">Hardware Engineering</span>, I specialize in synthesizable{" "}
            <span className="text-cyan-600 dark:text-cyan-400 font-semibold">Digital IC Design & RTL-to-GDSII ASIC Flow</span>.
            Under Eng. Ali M. Eltemsah's mentorship, I designed an autonomous multi-clock domain SoC Controller achieving{" "}
            <span className="text-textColor font-medium">100% formal equivalence across Pre/Post-PnR, 99.65% DFT ATPG fault coverage, and zero DRC/LVS/Antenna violations</span>.
          </p>
          <p>
            In <span className="text-textColor font-bold">Software Engineering</span>, I build production-grade enterprise platforms utilizing{" "}
            <span className="text-orange-600 dark:text-orange-400 font-semibold">.NET 10, C# 13, and React 19</span> with Modular Clean Architecture (such as{" "}
            <span className="text-textColor font-medium">CareSync Healthcare</span> and <span className="text-textColor font-medium">GEM Gym Operations</span>).
            I also instruct students in modern web technologies and have trained extensively in ICPC algorithmic problem solving.
          </p>
        </div>

        {/* Quick Facts Sidebar (4 Cols) */}
        <div className="lg:col-span-4 p-6 sm:p-7 rounded-3xl bg-white/90 dark:bg-slate-800/40 border border-slate-200/90 dark:border-cardBorder flex flex-col justify-between gap-4 shadow-xs">
          <div>
            <h3 className="text-xs font-bold font-heading uppercase tracking-wider text-textColor mb-4 flex items-center gap-2">
              <i className="fa-solid fa-id-badge text-cyan-500 dark:text-cyan-400"></i>
              <span>Quick Specifications</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-cardBorder">
                <span className="text-textMuted">Institution</span>
                <span className="font-semibold text-textColor text-right">Benha University</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-cardBorder">
                <span className="text-textMuted">Degree</span>
                <span className="font-semibold text-textColor text-right">B.Sc. Comm & Electronics</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-cardBorder">
                <span className="text-textMuted">Location</span>
                <span className="font-semibold text-textColor text-right">Cairo, Egypt</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-cardBorder">
                <span className="text-textMuted">Availability</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400 text-right">Full-Time / Freelance</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-textMuted">Spoken Languages</span>
                <span className="font-semibold text-textColor text-right">Arabic (Native), English</span>
              </div>
            </div>
          </div>

          <a
            href="https://wa.me/201143942227"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold shadow-md hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
          >
            <i className="fa-brands fa-whatsapp"></i>
            <span>Instant Chat</span>
          </a>
        </div>
      </div>

      {/* 4 Bento Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="p-5 rounded-3xl bg-white/90 dark:bg-slate-800/40 border border-slate-200/90 dark:border-cardBorder hover:border-cyan-500/40 transition-all group shadow-xs"
          >
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${stat.color} text-white flex items-center justify-center text-base mb-3 shadow-sm group-hover:scale-110 transition-transform`}>
              <i className={stat.icon}></i>
            </div>
            <div className={`text-2xl sm:text-3xl font-black font-heading ${stat.accent}`}>
              {stat.number}
            </div>
            <div className="text-xs sm:text-sm font-bold text-textColor mt-0.5">
              {stat.label}
            </div>
            <div className="text-[11px] text-textMuted mt-0.5">
              {stat.subtext}
            </div>
          </div>
        ))}
      </div>

      {/* 4 Core Engineering Pillars */}
      <div>
        <h3 className="text-lg sm:text-xl font-bold font-heading text-textColor mb-5 flex items-center gap-2">
          <i className="fa-solid fa-cubes-stacked text-secondColor dark:text-cyan-400 text-base"></i>
          <span>Engineering Pillars</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className={`p-6 rounded-3xl bg-gradient-to-br ${pillar.color} border border-slate-200/90 dark:border-cardBorder ${pillar.border} transition-all duration-300 flex flex-col justify-between group shadow-xs`}
            >
              <div>
                <div className="flex items-center gap-3.5 mb-3.5">
                  <div className={`w-12 h-12 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-cardBorder flex items-center justify-center text-xl ${pillar.iconColor} group-hover:scale-110 transition-transform shadow-xs`}>
                    <i className={pillar.icon}></i>
                  </div>
                  <h4 className="text-base sm:text-lg font-bold font-heading text-textColor group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                    {pillar.title}
                  </h4>
                </div>

                <p className="text-textMuted text-xs sm:text-sm leading-relaxed mb-4">
                  {pillar.desc}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200/80 dark:border-cardBorder/50">
                {pillar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-lg text-[10px] font-mono font-semibold bg-white/90 dark:bg-slate-900/40 text-slate-700 dark:text-textMuted border border-slate-200 dark:border-cardBorder"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Aboutme;
