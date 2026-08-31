import "/src/index.css";
import Nada from "/assets/Nada.png";
import cvFile from "../assets/Nada_Ashraf_CV.pdf";
import { useEffect, useState } from "react";

function Cover() {
  const roles = [
    "Digital IC Design & RTL Engineer",
    "Full-Stack (.NET & React) Developer",
    "Communication & Electronics Engineer",
    "Engineering Instructor",
  ];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden py-12 md:py-20 px-6 sm:px-10 lg:px-12">
      {/* Ambient background glow orbs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-cyan-500/15 dark:bg-cyan-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-glow"></div>
      <div className="absolute top-1/2 -right-24 w-96 h-96 bg-blue-500/15 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-20 left-1/3 w-80 h-80 bg-orange-500/15 dark:bg-orange-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left / Main Introduction */}
        <div className="lg:col-span-7 flex flex-col items-start text-left max-lg:items-center max-lg:text-center">
          {/* Welcome Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800/80 border border-cardBorder text-xs font-semibold text-secondColor dark:text-cyan-400 mb-6 shadow-sm">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span>Welcome to my engineering portfolio</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold font-heading text-textColor tracking-tight leading-[1.15] mb-4">
            Hi, I'm{" "}
            <span className="gradient-text font-black">Nada Ashraf</span>
          </h1>

          {/* Animated Dynamic Role */}
          <div className="h-10 sm:h-12 flex items-center mb-6">
            <span className="text-xl sm:text-2xl lg:text-3xl font-bold font-heading text-secondColor dark:text-cyan-300 transition-all duration-300">
              {roles[currentRoleIndex]}
            </span>
          </div>

          {/* Bio Description */}
          <p className="text-textMuted text-base sm:text-lg leading-relaxed mb-8 max-w-2xl font-normal">
            Communication & Electronics Engineering student at Shoubra Faculty of Engineering
            (Cumulative Grade: <span className="text-secondColor dark:text-cyan-400 font-semibold">Excellent</span>).
            Passionate about <span className="text-textColor font-semibold">Digital IC Design & RTL-to-GDS ASIC flow</span>,
            synthesizable hardware architectures, as well as{" "}
            <span className="text-textColor font-semibold">Full-Stack Web Development (.NET & React)</span>.
          </p>

          {/* Quick Skill Tags */}
          <div className="flex flex-wrap gap-2 mb-8 max-lg:justify-center">
            {[
              "Verilog HDL",
              "VHDL",
              "Design Compiler",
              "SpyGlass & Formality",
              "React.js",
              ".NET & C#",
              "ASP.NET Core",
              "SQL Server",
            ].map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 text-xs font-medium rounded-lg bg-slate-100 dark:bg-slate-800/60 text-textColor border border-cardBorder"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* CTA Action Buttons */}
          <div className="flex flex-wrap gap-4 items-center max-lg:justify-center">
            <a href="#Projects" className="btn-primary">
              <i className="fa-solid fa-layer-group"></i>
              <span>Explore Projects</span>
            </a>

            <a
              href={cvFile}
              download="Nada_Ashraf_CV.pdf"
              className="btn-secondary"
            >
              <i className="fa-solid fa-file-arrow-down text-secondColor dark:text-cyan-400"></i>
              <span>Download CV</span>
            </a>

            <a href="#Contact" className="btn-secondary">
              <i className="fa-regular fa-paper-plane text-orange-500"></i>
              <span>Contact Me</span>
            </a>
          </div>
        </div>

        {/* Right / Hero Avatar with Tech Badges */}
        <div className="lg:col-span-5 flex justify-center items-center relative mt-6 lg:mt-0">
          <div className="relative">
            {/* Glowing Gradient Backdrop Circle */}
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-orange-500 opacity-70 blur-xl animate-pulse-glow"></div>

            {/* Profile Avatar Frame */}
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 xl:w-80 xl:h-80 rounded-full p-2 bg-gradient-to-tr from-cyan-400 via-blue-600 to-orange-500 shadow-2xl">
              <div className="w-full h-full rounded-full overflow-hidden bg-slate-900 border-4 border-slate-900/80">
                <img
                  src={Nada}
                  alt="Nada Ashraf"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </div>

            {/* Floating Tech Badge 1: Verilog / RTL */}
            <div className="absolute -top-2 -left-4 sm:-left-6 px-3.5 py-2 rounded-2xl glass-card border border-cyan-500/30 flex items-center gap-2 shadow-lg animate-float">
              <i className="fa-solid fa-microchip text-cyan-400 text-lg sm:text-xl"></i>
              <span className="text-xs font-bold text-textColor">RTL / Verilog</span>
            </div>

            {/* Floating Tech Badge 2: .NET */}
            <div
              className="absolute -bottom-2 -left-2 sm:-left-4 px-3.5 py-2 rounded-2xl glass-card border border-indigo-500/30 flex items-center gap-2 shadow-lg animate-float"
              style={{ animationDelay: "1.5s" }}
            >
              <i className="devicon-dot-net-plain text-indigo-400 text-xl sm:text-2xl"></i>
              <span className="text-xs font-bold text-textColor">.NET & C#</span>
            </div>

            {/* Floating Tech Badge 3: React */}
            <div
              className="absolute top-1/4 -right-6 sm:-right-8 px-3.5 py-2 rounded-2xl glass-card border border-cyan-500/30 flex items-center gap-2 shadow-lg animate-float"
              style={{ animationDelay: "2.5s" }}
            >
              <i className="devicon-react-original text-cyan-400 text-xl sm:text-2xl"></i>
              <span className="text-xs font-bold text-textColor">React</span>
            </div>

            {/* Floating Tech Badge 4: ASIC & EDA */}
            <div
              className="absolute -bottom-4 right-4 sm:right-6 px-3.5 py-2 rounded-2xl glass-card border border-orange-500/30 flex items-center gap-2 shadow-lg animate-float"
              style={{ animationDelay: "3.2s" }}
            >
              <i className="fa-solid fa-gears text-orange-400 text-lg sm:text-xl"></i>
              <span className="text-xs font-bold text-textColor">ASIC & EDA</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Cover;
