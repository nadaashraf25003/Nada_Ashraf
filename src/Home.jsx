import "./index.css";
import { useEffect, useState, useContext } from "react";

// Components
import Aboutme from "./Pages/Aboutme";
import Cover from "./Pages/Cover";
import Education from "./Pages/Education";
import Skills from "./Pages/Skills";
import Experience from "./Pages/Experience";
import Services from "./Pages/Services";
import Projects from "./Pages/Projects";
import Achievements from "./Pages/Achievements";
import Contact from "./Pages/Contact";
import Navbar from "./Pages/Navbar";
import Footer from "./Pages/Footer";
import { ThemeContext } from "./Context/ThemeContext";

function Home() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-navyGradient ambient-dot-grid relative text-textColor transition-colors duration-300">
      {/* Background Ambient Glow Lighting */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-glow"></div>
      <div className="fixed bottom-10 right-1/4 w-96 h-96 bg-blue-600/10 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="fixed top-1/2 right-10 w-80 h-80 bg-orange-500/10 dark:bg-orange-500/10 rounded-full blur-3xl pointer-events-none -z-10"></div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start relative">
          {/* Left Navigation (Sticky on desktop, top bar on mobile) */}
          <Navbar />

          {/* Right Main Content Stream */}
          <main className="w-full lg:flex-1 min-w-0 max-lg:pt-14 space-y-12">
            {/* 1. Hero Cover */}
            <div id="Home" className="glass-card rounded-3xl overflow-hidden border border-cardBorder shadow-2xl">
              <Cover />
            </div>

            {/* 2. About Me */}
            <div id="About" className="glass-card rounded-3xl overflow-hidden border border-cardBorder shadow-2xl">
              <Aboutme />
            </div>

            {/* 3. Education */}
            <div id="Education" className="glass-card rounded-3xl overflow-hidden border border-cardBorder shadow-2xl">
              <Education />
            </div>

            {/* 4. Experience & Career */}
            <div id="Experience" className="glass-card rounded-3xl overflow-hidden border border-cardBorder shadow-2xl">
              <Experience />
            </div>

            {/* 5. Skills Toolkit */}
            <div id="Skills" className="glass-card rounded-3xl overflow-hidden border border-cardBorder shadow-2xl">
              <Skills />
            </div>

            {/* 6. Services */}
            <div id="Services" className="glass-card rounded-3xl overflow-hidden border border-cardBorder shadow-2xl">
              <Services />
            </div>

            {/* 7. Projects Showcase */}
            <div id="Projects" className="glass-card rounded-3xl overflow-hidden border border-cardBorder shadow-2xl">
              <Projects />
            </div>

            {/* High-Converting Call to Action Banner */}
            <div className="relative rounded-3xl overflow-hidden p-8 sm:p-12 text-center gradient-border-card shadow-2xl">
              {/* Background gradient orbs */}
              <div className="absolute -top-12 -left-12 w-64 h-64 bg-cyan-500/20 rounded-full blur-2xl pointer-events-none"></div>
              <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-orange-500/20 rounded-full blur-2xl pointer-events-none"></div>

              <div className="relative z-10 max-w-2xl mx-auto space-y-5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 text-secondColor dark:text-cyan-400 border border-cyan-500/20 text-xs font-bold uppercase tracking-wider">
                  <i className="fa-solid fa-bolt"></i>
                  <span>Have a Project in Mind?</span>
                </span>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-textColor tracking-tight">
                  Let's Discuss & Build Something Amazing
                </h2>

                <p className="text-textMuted text-base sm:text-lg leading-relaxed">
                  I'm always open to discussing new opportunities, full-stack web projects, API architectures, and creative technical ideas.
                </p>

                <div className="pt-3 flex flex-wrap justify-center gap-4">
                  <a
                    href="https://wa.me/201143942227"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent"
                  >
                    <i className="fa-brands fa-whatsapp text-lg"></i>
                    <span>Chat on WhatsApp</span>
                  </a>

                  <a href="#Contact" className="btn-secondary">
                    <i className="fa-regular fa-envelope text-secondColor dark:text-cyan-400"></i>
                    <span>Send an Email</span>
                  </a>
                </div>
              </div>
            </div>

            {/* 8. Achievements & Certifications */}
            <div id="Achievements" className="glass-card rounded-3xl overflow-hidden border border-cardBorder shadow-2xl">
              <Achievements />
            </div>

            {/* 9. Contact */}
            <div id="Contact" className="glass-card rounded-3xl overflow-hidden border border-cardBorder shadow-2xl">
              <Contact />
            </div>

            {/* 10. Footer */}
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <Footer />
            </div>
          </main>
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* Back to Top */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="w-12 h-12 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30 flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300"
            title="Back to Top"
          >
            <i className="fa-solid fa-arrow-up text-sm"></i>
          </button>
        )}
      </div>
    </div>
  );
}

export default Home;
