import "/src/index.css";
import Nada from "/assets/Nada.png";

function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: "Overview", href: "#Home" },
    { name: "About", href: "#About" },
    { name: "Education", href: "#Education" },
    { name: "Experience", href: "#Experience" },
    { name: "Skills", href: "#Skills" },
    { name: "Services", href: "#Services" },
    { name: "Projects", href: "#Projects" },
    { name: "Credentials", href: "#Achievements" },
    { name: "Contact", href: "#Contact" },
  ];

  return (
    <footer className="border-t border-slate-200 dark:border-cardBorder pt-10 pb-8 px-5 sm:px-10 lg:px-12 bg-white/90 dark:bg-slate-900/60 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full p-[2px] bg-gradient-to-tr from-cyan-400 to-orange-500 shadow-sm flex-shrink-0">
            <img
              src={Nada}
              alt="Nada Ashraf"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <div>
            <h3 className="text-base font-bold font-heading text-textColor leading-tight flex items-center gap-1.5">
              <span>Nada Ashraf</span>
              <i className="fa-solid fa-circle-check text-cyan-400 text-xs"></i>
            </h3>
            <p className="text-xs text-textMuted">
              Digital IC Design & Full-Stack Engineer
            </p>
          </div>
        </div>

        {/* Quick Nav */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-textMuted font-medium">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-secondColor dark:hover:text-cyan-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Social Dock */}
        <div className="flex items-center gap-2">
          <a
            href="https://www.linkedin.com/in/nada-ashraf-386223287/"
            target="_blank"
            rel="noreferrer"
            className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-textMuted hover:text-blue-500 border border-slate-200 dark:border-cardBorder transition-colors shadow-xs"
            title="LinkedIn"
          >
            <i className="fa-brands fa-linkedin-in text-xs"></i>
          </a>
          <a
            href="https://github.com/nadaashraf25003"
            target="_blank"
            rel="noreferrer"
            className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-textMuted hover:text-cyan-400 border border-slate-200 dark:border-cardBorder transition-colors shadow-xs"
            title="GitHub"
          >
            <i className="fa-brands fa-github text-xs"></i>
          </a>
          <a
            href="https://wa.me/201143942227"
            target="_blank"
            rel="noreferrer"
            className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-textMuted hover:text-emerald-400 border border-slate-200 dark:border-cardBorder transition-colors shadow-xs"
            title="WhatsApp"
          >
            <i className="fa-brands fa-whatsapp text-xs"></i>
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-8 pt-6 border-t border-slate-200 dark:border-cardBorder text-center text-xs text-textMuted">
        <p>© {currentYear} Nada Ashraf. Crafted with modern design, clean architecture & synthesizable precision.</p>
      </div>
    </footer>
  );
}

export default Footer;
