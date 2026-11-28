import "./index.css";
import { useEffect, useState } from "react";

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

function Home() {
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
      {/* Background Ambient Mesh & Dynamic Glow Orbs */}
      <div className="ambient-mesh"></div>
      <div className="fixed top-0 left-1/4 w-[32rem] h-[32rem] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-glow"></div>
      <div className="fixed bottom-10 right-1/4 w-[28rem] h-[28rem] bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="fixed top-1/2 right-10 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none -z-10"></div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 lg:py-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start relative">
          {/* Left Navigation (Sticky on desktop, top bar on mobile) */}
          <Navbar />

          {/* Right Main Content Stream */}
          <main className="w-full lg:flex-1 min-w-0 max-lg:pt-16 space-y-10 sm:space-y-12">
            {/* 1. Hero Cover */}
            <section id="Home" className="bento-card overflow-hidden shadow-2xl">
              <Cover />
            </section>

            {/* 2. About Me */}
            <section id="About" className="bento-card overflow-hidden shadow-2xl">
              <Aboutme />
            </section>

            {/* 3. Education */}
            <section id="Education" className="bento-card overflow-hidden shadow-2xl">
              <Education />
            </section>

            {/* 4. Experience & Career */}
            <section id="Experience" className="bento-card overflow-hidden shadow-2xl">
              <Experience />
            </section>

            {/* 5. Skills Toolkit */}
            <section id="Skills" className="bento-card overflow-hidden shadow-2xl">
              <Skills />
            </section>

            {/* 6. Services */}
            <section id="Services" className="bento-card overflow-hidden shadow-2xl">
              <Services />
            </section>

            {/* 7. Projects Showcase */}
            <section id="Projects" className="bento-card overflow-hidden shadow-2xl">
              <Projects />
            </section>

            {/* High-Converting Call to Action Banner */}
            <div className="relative rounded-3xl overflow-hidden p-8 sm:p-12 text-center gradient-border-card shadow-2xl">
              {/* Background gradient orbs */}
              <div className="absolute -top-12 -left-12 w-64 h-64 bg-cyan-500/20 rounded-full blur-2xl pointer-events-none"></div>
              <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-orange-500/20 rounded-full blur-2xl pointer-events-none"></div>

              <div className="relative z-10 max-w-2xl mx-auto space-y-5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 text-secondColor dark:text-cyan-400 border border-cyan-500/20 text-xs font-bold uppercase tracking-wider">
                  <i className="fa-solid fa-bolt text-amber-400"></i>
                  <span>Have a Project in Mind?</span>
                </span>

                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-textColor tracking-tight">
                  Let's Discuss & Build Something Exceptional
                </h2>

                <p className="text-textMuted text-sm sm:text-base leading-relaxed">
                  Available for Digital IC / RTL engineering, full-stack .NET & React systems, microservices architectures, and technical collaborations.
                </p>

                <div className="pt-3 flex flex-wrap justify-center gap-3.5">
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
            <section id="Achievements" className="bento-card overflow-hidden shadow-2xl">
              <Achievements />
            </section>

            {/* 9. Contact */}
            <section id="Contact" className="bento-card overflow-hidden shadow-2xl">
              <Contact />
            </section>

            {/* 10. Footer */}
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <Footer />
            </div>
          </main>
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="w-11 h-11 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30 flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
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
