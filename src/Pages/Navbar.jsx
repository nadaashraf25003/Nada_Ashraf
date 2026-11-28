import "/src/index.css";
import Nada from "/assets/Nada.png";
import { useEffect, useState, useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHash, setActiveHash] = useState(() => window.location.hash || "#Home");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { theme, toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveHash(window.location.hash || "#Home");
    };

    const handleScroll = () => {
      const sections = [
        "Home",
        "About",
        "Education",
        "Experience",
        "Skills",
        "Services",
        "Projects",
        "Achievements",
        "Contact",
      ];
      const scrollPosition = window.scrollY + 220;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveHash(`#${section}`);
            break;
          }
        }
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const navItems = [
    { name: "Overview", href: "#Home", icon: "fa-solid fa-house" },
    { name: "About Me", href: "#About", icon: "fa-solid fa-user-astronaut" },
    { name: "Education", href: "#Education", icon: "fa-solid fa-graduation-cap" },
    { name: "Experience", href: "#Experience", icon: "fa-solid fa-briefcase" },
    { name: "Skills", href: "#Skills", icon: "fa-solid fa-code" },
    { name: "Services", href: "#Services", icon: "fa-solid fa-gears" },
    { name: "Projects", href: "#Projects", icon: "fa-solid fa-diagram-project" },
    { name: "Credentials", href: "#Achievements", icon: "fa-solid fa-award" },
    { name: "Contact", href: "#Contact", icon: "fa-solid fa-envelope" },
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/nada-ashraf-386223287/",
      icon: "fa-brands fa-linkedin-in",
      hover: "hover:text-[#0077B5] hover:border-[#0077B5]/40",
    },
    {
      name: "GitHub",
      href: "https://github.com/nadaashraf25003",
      icon: "fa-brands fa-github",
      hover: "hover:text-cyan-400 hover:border-cyan-400/40",
    },
    {
      name: "WhatsApp",
      href: "https://wa.me/201143942227",
      icon: "fa-brands fa-whatsapp",
      hover: "hover:text-emerald-400 hover:border-emerald-400/40",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/nadaasraf.asraf.3",
      icon: "fa-brands fa-facebook-f",
      hover: "hover:text-blue-500 hover:border-blue-500/40",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/nada_ashraf252003/?__pwa=1",
      icon: "fa-brands fa-instagram",
      hover: "hover:text-pink-500 hover:border-pink-500/40",
    },
  ];

  const handleNavClick = (href) => {
    setActiveHash(href);
    setIsOpen(false);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("nadanadaashraf25@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <>
      {/* Desktop Sidebar Navigation */}
      <aside className="w-[260px] xl:w-[280px] bento-card p-4 xl:p-5 flex flex-col justify-between max-lg:hidden sticky top-4 xl:top-6 max-h-[calc(100vh-2rem)] overflow-y-auto shadow-2xl backdrop-blur-2xl">
        {/* Profile Branding Header */}
        <div className="flex flex-col items-center text-center pb-2 border-b border-slate-200/80 dark:border-cardBorder/60">
          <div className="relative group mb-2">
            <div className="w-16 h-16 xl:w-20 xl:h-20 rounded-full p-[2.5px] bg-gradient-to-tr from-cyan-400 via-blue-500 to-orange-500 shadow-glowCyan group-hover:scale-105 transition-all duration-300">
              <img
                src={Nada}
                alt="Nada Ashraf"
                className="w-full h-full rounded-full object-cover bg-slate-900"
              />
            </div>
            {/* Live Status Indicator */}
            <span
              className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full"
              title="Available for opportunities"
            >
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75"></span>
            </span>
          </div>

          <h2 className="text-base xl:text-lg font-bold font-heading text-textColor tracking-tight flex items-center justify-center gap-1.5 leading-tight">
            <span>Nada Ashraf</span>
            <i className="fa-solid fa-circle-check text-cyan-400 text-xs" title="Verified Profile"></i>
          </h2>
          <p className="text-[11px] font-semibold text-secondColor dark:text-cyan-400 uppercase tracking-wider mt-0.5">
            Digital IC & Full-Stack
          </p>

          {/* Quick status pill */}
          <div className="mt-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Available for Hire</span>
          </div>
        </div>

        {/* Navigation List (All 9 items visible without clipping) */}
        <nav className="my-2">
          <ul className="space-y-0.5">
            {navItems.map((item) => {
              const active = activeHash === item.href;
              return (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className={`flex items-center gap-2.5 px-3 py-1.5 xl:py-2 rounded-xl font-medium text-xs xl:text-sm transition-all duration-200 group relative ${
                      active
                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/30 font-semibold"
                        : "text-textMuted hover:text-textColor hover:bg-slate-100 dark:hover:bg-slate-800/60"
                    }`}
                  >
                    <i
                      className={`${item.icon} text-sm transition-transform duration-200 ${
                        active
                          ? "text-white"
                          : "text-secondColor dark:text-cyan-400 group-hover:scale-110"
                      }`}
                    ></i>
                    <span>{item.name}</span>
                    {active && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Social Dock & Theme Switch */}
        <div className="pt-2 border-t border-slate-200 dark:border-cardBorder space-y-2">
          {/* Quick Copy Email Button */}
          <button
            onClick={copyEmail}
            className="w-full py-1.5 px-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-cardBorder text-xs font-semibold text-textMuted hover:text-cyan-500 dark:hover:text-cyan-400 flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-xs"
            title="Copy Email to Clipboard"
          >
            <i className={copiedEmail ? "fa-solid fa-check text-emerald-500" : "fa-regular fa-copy"}></i>
            <span>{copiedEmail ? "Email Copied!" : "Copy Email"}</span>
          </button>

          {/* Social Icons Dock + Theme Mode Switch */}
          <div className="flex items-center justify-between gap-1 pt-1 border-t border-slate-200/80 dark:border-cardBorder/60">
            <div className="flex items-center gap-1">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  title={s.name}
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-textMuted bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-cardBorder transition-all duration-200 hover:-translate-y-0.5 ${s.hover} shadow-xs`}
                >
                  <i className={`${s.icon} text-[11px]`}></i>
                </a>
              ))}
            </div>

            <button
              onClick={toggleTheme}
              className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 text-textColor hover:text-cyan-500 dark:hover:text-cyan-400 border border-slate-200 dark:border-cardBorder flex items-center justify-center transition-colors cursor-pointer shadow-xs flex-shrink-0"
              title="Toggle Theme Mode"
            >
              {theme === "dark" ? (
                <i className="fa-solid fa-sun text-amber-400 text-xs"></i>
              ) : (
                <i className="fa-solid fa-moon text-blue-600 text-xs"></i>
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Top Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 lg:hidden glass-nav px-4 py-2.5 flex items-center justify-between border-b border-slate-200/80 dark:border-cardBorder shadow-md bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl">
        <a href="#Home" className="flex items-center gap-2.5" onClick={() => setIsOpen(false)}>
          <div className="w-9 h-9 rounded-full p-[2px] bg-gradient-to-tr from-cyan-400 to-orange-500 flex-shrink-0 shadow-xs">
            <img
              src={Nada}
              alt="Nada Ashraf"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <div>
            <h1 className="font-heading font-bold text-sm text-textColor leading-tight flex items-center gap-1">
              <span>Nada Ashraf</span>
              <i className="fa-solid fa-circle-check text-cyan-400 text-[10px]"></i>
            </h1>
            <span className="text-[10px] text-secondColor dark:text-cyan-400 font-semibold uppercase tracking-wider">
              Digital IC & Full-Stack
            </span>
          </div>
        </a>

        <div className="flex items-center gap-2">
          {/* Theme Mode Toggle Button */}
          <button
            onClick={toggleTheme}
            className="w-10 h-10 min-w-[40px] min-h-[40px] aspect-square rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-amber-400 border border-slate-200 dark:border-white/10 shadow-xs hover:border-cyan-500/50 flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer flex-shrink-0"
            title="Toggle theme"
          >
            {theme === "dark" ? (
              <i className="fa-solid fa-sun text-amber-400 text-sm"></i>
            ) : (
              <i className="fa-solid fa-moon text-blue-600 text-sm"></i>
            )}
          </button>

          {/* Menu Hamburger / Close Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-10 h-10 min-w-[40px] min-h-[40px] aspect-square rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/25 flex items-center justify-center hover:scale-105 active:scale-95 transition-all border border-cyan-400/30 cursor-pointer flex-shrink-0"
            aria-label="Toggle Navigation Menu"
          >
            <i className={`fa-solid ${isOpen ? "fa-xmark" : "fa-bars"} text-sm`}></i>
          </button>
        </div>
      </header>

      {/* Mobile Slide-Down Menu (Attached seamlessly under header) */}
      {isOpen && (
        <div className="fixed top-[55px] inset-x-0 bottom-0 z-40 bg-white/98 dark:bg-slate-950/98 backdrop-blur-2xl lg:hidden flex flex-col justify-between p-5 overflow-y-auto border-t border-slate-200/80 dark:border-white/10 animate__animated animate__fadeIn animate__faster">
          <div className="space-y-4">
            {/* Top drawer status bar */}
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-200/80 dark:border-white/10">
              <span className="text-xs font-bold text-textMuted uppercase tracking-wider flex items-center gap-1.5">
                <i className="fa-solid fa-compass text-cyan-500"></i>
                <span>Navigation</span>
              </span>
              <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Available for Hire</span>
              </span>
            </div>

            {/* Navigation links */}
            <nav>
              <ul className="space-y-1.5">
                {navItems.map((item) => {
                  const active = activeHash === item.href;
                  return (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        onClick={() => handleNavClick(item.href)}
                        className={`flex items-center justify-between px-4 py-3 rounded-2xl font-bold text-sm sm:text-base transition-all duration-200 ${
                          active
                            ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 font-extrabold"
                            : "text-slate-700 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <i
                            className={`${item.icon} text-base ${
                              active ? "text-white" : "text-secondColor dark:text-cyan-400"
                            }`}
                          ></i>
                          <span>{item.name}</span>
                        </div>
                        {active && (
                          <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Bottom Drawer Actions */}
          <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 space-y-2.5 mt-4">
            <button
              onClick={copyEmail}
              className="w-full py-3 px-4 rounded-2xl bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-400 border border-slate-200 dark:border-white/10 text-xs sm:text-sm font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <i className={copiedEmail ? "fa-solid fa-check text-emerald-500" : "fa-regular fa-copy"}></i>
              <span>{copiedEmail ? "Email Copied to Clipboard!" : "Copy Email"}</span>
            </button>

            <a
              href="https://wa.me/201143942227"
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 px-4 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 border border-emerald-500/25 text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2"
            >
              <i className="fa-brands fa-whatsapp text-sm"></i>
              <span>Chat with Nada on WhatsApp</span>
            </a>

            <div className="flex items-center justify-between gap-2 pt-1">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  title={s.name}
                  className="w-11 h-11 rounded-2xl flex items-center justify-center text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-white/10 hover:border-cyan-500 hover:text-cyan-500 hover:scale-105 active:scale-95 transition-all shadow-xs"
                >
                  <i className={`${s.icon} text-base`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
