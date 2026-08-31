import "/src/index.css";
import Nada from "/assets/Nada.png";

function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: "Home", href: "#Home" },
    { name: "About", href: "#About" },
    { name: "Education", href: "#Education" },
    { name: "Experience", href: "#Experience" },
    { name: "Skills", href: "#Skills" },
    { name: "Services", href: "#Services" },
    { name: "Projects", href: "#Projects" },
    { name: "Achievements", href: "#Achievements" },
    { name: "Contact", href: "#Contact" },
  ];

  return (
    <footer className="border-t border-cardBorder pt-12 pb-8 px-6 sm:px-10 lg:px-12 bg-slate-900/40 backdrop-blur-md">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full p-[2px] bg-gradient-to-tr from-cyan-400 to-orange-500">
            <img
              src={Nada}
              alt="Nada Ashraf"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <div>
            <h3 className="text-base font-bold font-heading text-textColor leading-tight">
              Nada Ashraf
            </h3>
            <p className="text-xs text-textMuted">
              Digital IC Design & Full-Stack Engineer
            </p>
          </div>
        </div>

        {/* Quick Nav */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-textMuted font-medium">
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
            className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-textMuted hover:text-blue-500 transition-colors"
            title="LinkedIn"
          >
            <i className="fa-brands fa-linkedin-in text-xs"></i>
          </a>
          <a
            href="https://github.com/nadaashraf25003"
            target="_blank"
            rel="noreferrer"
            className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-textMuted hover:text-cyan-400 transition-colors"
            title="GitHub"
          >
            <i className="fa-brands fa-github text-xs"></i>
          </a>
          <a
            href="https://wa.me/201143942227"
            target="_blank"
            rel="noreferrer"
            className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-textMuted hover:text-emerald-400 transition-colors"
            title="WhatsApp"
          >
            <i className="fa-brands fa-whatsapp text-xs"></i>
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-8 pt-6 border-t border-cardBorder text-center text-xs text-textMuted">
        <p>© {currentYear} Nada Ashraf. Crafted with passion, clean code & modern design.</p>
      </div>
    </footer>
  );
}

export default Footer;
