import "/src/index.css";
import Nada from "/assets/Nada.png";
import { useEffect, useState, useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHash, setActiveHash] = useState(() => window.location.hash || "#Home");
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
      const scrollPosition = window.scrollY + 200;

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

  const navItems = [
    { name: "Home", href: "#Home", icon: "fa-solid fa-house" },
    { name: "About", href: "#About", icon: "fa-solid fa-user" },
    { name: "Education", href: "#Education", icon: "fa-solid fa-graduation-cap" },
    { name: "Experience", href: "#Experience", icon: "fa-solid fa-briefcase" },
    { name: "Skills", href: "#Skills", icon: "fa-solid fa-code" },
    { name: "Services", href: "#Services", icon: "fa-solid fa-gears" },
    { name: "Projects", href: "#Projects", icon: "fa-solid fa-diagram-project" },
    { name: "Achievements", href: "#Achievements", icon: "fa-solid fa-trophy" },
    { name: "Contact", href: "#Contact", icon: "fa-solid fa-envelope" },
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/nada-ashraf-386223287/",
      icon: "fa-brands fa-linkedin-in",
      hover: "hover:text-[#0077B5] hover:border-[#0077B5]",
    },
    {
      name: "GitHub",
      href: "https://github.com/nadaashraf25003",
      icon: "fa-brands fa-github",
      hover: "hover:text-cyan-400 hover:border-cyan-400",
    },
    {
      name: "WhatsApp",
      href: "https://wa.me/201143942227",
      icon: "fa-brands fa-whatsapp",
      hover: "hover:text-emerald-400 hover:border-emerald-400",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/nadaasraf.asraf.3",
      icon: "fa-brands fa-facebook-f",
      hover: "hover:text-blue-500 hover:border-blue-500",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/nada_ashraf252003/?__pwa=1",
      icon: "fa-brands fa-instagram",
      hover: "hover:text-pink-500 hover:border-pink-500",
    },
  ];

  const handleNavClick = (href) => {
    setActiveHash(href);
    setIsOpen(false);
  };

  return (
    <>
      {/* Desktop Sidebar Navigation */}
      <aside className="h-full min-h-[92vh] w-[260px] xl:w-[290px] glass-card rounded-2xl p-6 flex flex-col justify-between max-lg:hidden sticky top-6 border border-cardBorder shadow-2xl backdrop-blur-xl">
        {/* Profile Branding Header */}
        <div className="flex flex-col items-center text-center">
          <div className="relative group mb-4">
            <div className="w-24 h-24 rounded-full p-[3px] bg-gradient-to-tr from-cyan-400 via-blue-500 to-orange-500 shadow-glowCyan group-hover:scale-105 transition-all duration-300">
              <img
                src={Nada}
                alt="Nada Ashraf"
                className="w-full h-full rounded-full object-cover bg-slate-900"
              />
            </div>
            {/* Online Status Indicator */}
            <span
              className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full"
              title="Available for projects"
            >
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75"></span>
            </span>
          </div>

          <h2 className="text-xl xl:text-2xl font-bold font-heading text-textColor tracking-tight">
            Nada Ashraf
          </h2>
          <p className="text-xs font-semibold text-secondColor dark:text-cyan-400 mt-1 uppercase tracking-wider">
            Digital IC & Full-Stack
          </p>

          {/* Quick status chip */}
          <div className="mt-3 px-3 py-1 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            Available for hire
          </div>
        </div>

        {/* Navigation List */}
        <nav className="my-5 overflow-y-auto pr-1 scrollbar-none">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const active = activeHash === item.href;
              return (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className={`flex items-center gap-3.5 px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 group ${
                      active
                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/25 font-semibold"
                        : "text-textMuted hover:text-textColor hover:bg-slate-100 dark:hover:bg-slate-800/60"
                    }`}
                  >
                    <i
                      className={`${item.icon} text-base transition-transform duration-200 ${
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
        <div className="pt-4 border-t border-cardBorder">
          <div className="flex items-center justify-center gap-2">
            {socialLinks.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                title={s.name}
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-textMuted bg-slate-100 dark:bg-slate-800/80 border border-cardBorder transition-all duration-200 hover:-translate-y-1 ${s.hover}`}
              >
                <i className={`${s.icon} text-xs`}></i>
              </a>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-cardBorder flex items-center justify-between px-2">
            <span className="text-xs text-textMuted font-medium">Theme Mode</span>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-textColor hover:text-cyan-400 transition-colors"
              title="Toggle Theme"
            >
              {theme === "dark" ? (
                <i className="fa-solid fa-sun text-amber-400"></i>
              ) : (
                <i className="fa-solid fa-moon text-blue-500"></i>
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Top Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 lg:hidden glass-nav px-5 py-3.5 flex items-center justify-between border-b border-cardBorder shadow-lg">
        <a href="#Home" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full p-[2px] bg-gradient-to-tr from-cyan-400 to-orange-500">
            <img
              src={Nada}
              alt="Nada Ashraf"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <div>
            <h1 className="font-heading font-bold text-base text-textColor leading-tight">
              Nada Ashraf
            </h1>
            <span className="text-[11px] text-secondColor dark:text-cyan-400 font-medium">
              Digital IC & Full-Stack Engineer
            </span>
          </div>
        </a>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-textColor border border-cardBorder transition-colors"
            title="Toggle theme"
          >
            {theme === "dark" ? (
              <i className="fa-solid fa-sun text-amber-400 text-sm"></i>
            ) : (
              <i className="fa-solid fa-moon text-blue-500 text-sm"></i>
            )}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20"
            aria-label="Toggle Navigation Menu"
          >
            <i className={`fa-solid ${isOpen ? "fa-xmark" : "fa-bars"} text-base`}></i>
          </button>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden animate__animated animate__fadeIn animate__faster"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="fixed top-16 right-4 left-4 bottom-6 rounded-2xl glass-card p-6 flex flex-col justify-between border border-cardBorder shadow-2xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="my-2">
              <ul className="space-y-1.5">
                {navItems.map((item) => {
                  const active = activeHash === item.href;
                  return (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        onClick={() => handleNavClick(item.href)}
                        className={`flex items-center gap-3.5 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
                          active
                            ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-md shadow-cyan-500/25"
                            : "text-textMuted hover:text-textColor hover:bg-slate-100 dark:hover:bg-slate-800/60"
                        }`}
                      >
                        <i
                          className={`${item.icon} text-base ${
                            active ? "text-white" : "text-secondColor dark:text-cyan-400"
                          }`}
                        ></i>
                        <span>{item.name}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="pt-4 border-t border-cardBorder">
              <div className="flex items-center justify-around">
                {socialLinks.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-textMuted bg-slate-100 dark:bg-slate-800/80 border border-cardBorder"
                  >
                    <i className={`${s.icon} text-base`}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
