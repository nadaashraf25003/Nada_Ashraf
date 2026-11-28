import "/src/index.css";
import Nada from "/assets/Nada.png";
import fullStackCv from "../assets/Nada_Ashraf_FullStack_CV.pdf";
import digitalIcCv from "../assets/Nada_Ashraf_Digital_IC_CV.pdf";
import { useEffect, useState, useRef } from "react";

function Cover() {
  const roles = [
    "Digital IC Design & RTL Engineer",
    "Full-Stack (.NET & React) Developer",
    "Communication & Electronics Engineer",
    "Engineering Instructor",
  ];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [showCvModal, setShowCvModal] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowCvModal(false);
      }
    };

    if (showCvModal) {
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showCvModal]);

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
          <div className="flex flex-wrap gap-4 items-center max-lg:justify-center relative">
            <a href="#Projects" className="btn-primary">
              <i className="fa-solid fa-layer-group"></i>
              <span>Explore Projects</span>
            </a>

            {/* Download CV Trigger Button */}
            <button
              type="button"
              onClick={() => setShowCvModal(true)}
              className="btn-secondary flex items-center gap-2 group cursor-pointer"
              aria-haspopup="dialog"
            >
              <i className="fa-solid fa-file-arrow-down text-secondColor dark:text-cyan-400 group-hover:translate-y-0.5 transition-transform"></i>
              <span>Download CV</span>
            </button>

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

      {/* Dual CV Selection Modal (Fixed Overlay - 100% immune to parent overflow/clipping) */}
      {showCvModal && (
        <div
          className="fixed inset-0 z-[100] overflow-y-auto overscroll-contain p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setShowCvModal(false)}
        >
          {/* Scroll & Center Wrapper: vertically centers when height permits, scrolls smoothly on small screens */}
          <div className="min-h-full flex items-center justify-center py-4">
            <div
              className="relative w-full max-w-lg rounded-3xl glass-card border border-cyan-500/40 p-5 sm:p-7 shadow-2xl backdrop-blur-2xl bg-slate-900/95 text-textColor space-y-4 sm:space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-3 border-b border-cardBorder pb-3.5 sm:pb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-cyan-500/10 text-secondColor dark:text-cyan-400 border border-cyan-500/20 mb-1.5 sm:mb-2">
                    <i className="fa-solid fa-file-lines"></i>
                    <span>Select Resume</span>
                  </span>
                  <h3 className="text-lg sm:text-2xl font-bold font-heading text-textColor">
                    Download Specialized CV
                  </h3>
                  <p className="text-xs sm:text-sm text-textMuted mt-0.5 sm:mt-1">
                    Choose your engineering domain to download or preview:
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowCvModal(false)}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-800 text-textMuted hover:text-textColor hover:bg-slate-700 flex items-center justify-center transition-colors cursor-pointer flex-shrink-0"
                  title="Close"
                >
                  <i className="fa-solid fa-xmark text-sm"></i>
                </button>
              </div>

              {/* Options List */}
              <div className="space-y-3 sm:space-y-3.5">
                {/* Option 1: Full-Stack CV */}
                <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-800/60 hover:bg-cyan-500/10 border border-cardBorder hover:border-cyan-500/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 group">
                  <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-cyan-500/15 text-secondColor dark:text-cyan-400 flex items-center justify-center text-lg sm:text-xl flex-shrink-0 group-hover:scale-110 transition-transform">
                      <i className="fa-solid fa-code"></i>
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm sm:text-base font-bold text-textColor group-hover:text-cyan-400 transition-colors">
                        Full-Stack Web CV
                      </h4>
                      <p className="text-xs text-textMuted mt-0.5 leading-snug">
                        .NET 10, React 19, TypeScript, SQL Server & APIs
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0 w-full sm:w-auto justify-end pt-2 sm:pt-0 border-t sm:border-0 border-cardBorder/40">
                    <a
                      href="https://drive.google.com/file/d/1DXPHRXpWyOr3XyX5l5xdEd7DA6u-hx4P/view?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-10 px-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-textMuted hover:text-cyan-400 border border-cardBorder flex items-center justify-center gap-2 text-xs sm:text-sm font-medium transition-colors"
                      title="Preview Full-Stack CV on Google Drive"
                    >
                      <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      <span className="sm:hidden text-xs">Drive</span>
                    </a>
                    <a
                      href={fullStackCv}
                      download="Nada_Ashraf_FullStack_CV.pdf"
                      onClick={() => setShowCvModal(false)}
                      className="h-10 flex-1 sm:flex-none px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs sm:text-sm font-bold shadow-md hover:scale-105 transition-all flex items-center justify-center gap-2 cursor-pointer"
                      title="Download Full-Stack CV PDF"
                    >
                      <i className="fa-solid fa-download text-xs"></i>
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>

                {/* Option 2: Digital IC & RTL CV */}
                <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-800/60 hover:bg-orange-500/10 border border-cardBorder hover:border-orange-500/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 group">
                  <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-orange-500/15 text-orange-500 flex items-center justify-center text-lg sm:text-xl flex-shrink-0 group-hover:scale-110 transition-transform">
                      <i className="fa-solid fa-microchip"></i>
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm sm:text-base font-bold text-textColor group-hover:text-orange-400 transition-colors">
                        Digital IC & RTL CV
                      </h4>
                      <p className="text-xs text-textMuted mt-0.5 leading-snug">
                        RTL-to-GDSII, Verilog, Synopsys & Cadence
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0 w-full sm:w-auto justify-end pt-2 sm:pt-0 border-t sm:border-0 border-cardBorder/40">
                    <a
                      href="https://drive.google.com/file/d/1KEX1VLkHFWalCTK4bEmoF3MfN1ZuwUK2/view?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-10 px-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-textMuted hover:text-orange-400 border border-cardBorder flex items-center justify-center gap-2 text-xs sm:text-sm font-medium transition-colors"
                      title="Preview Digital IC CV on Google Drive"
                    >
                      <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      <span className="sm:hidden text-xs">Drive</span>
                    </a>
                    <a
                      href={digitalIcCv}
                      download="Nada_Ashraf_Digital_IC_CV.pdf"
                      onClick={() => setShowCvModal(false)}
                      className="h-10 flex-1 sm:flex-none px-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 text-white text-xs sm:text-sm font-bold shadow-md hover:scale-105 transition-all flex items-center justify-center gap-2 cursor-pointer"
                      title="Download Digital IC CV PDF"
                    >
                      <i className="fa-solid fa-download text-xs"></i>
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick Footer hint */}
              <div className="pt-2 text-center text-xs text-textMuted flex items-center justify-center gap-1.5 border-t border-cardBorder">
                <i className="fa-regular fa-circle-question text-cyan-400 text-[11px]"></i>
                <span>Both resumes include detailed project repositories and signoff metrics</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Cover;
