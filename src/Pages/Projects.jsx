import "/src/index.css";
import { projects } from "../../db";
import { useState, useMemo } from "react";

function Projects() {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeFilter, setActiveFilter] = useState("All");
  const projectsPerPage = 4;

  const parseProjectDate = (dateText) => {
    if (!dateText) return 0;
    const matches = [...dateText.matchAll(/([A-Za-z]+)\s+(\d{4})/g)];
    if (!matches.length) return 0;

    const monthMap = {
      jan: 0,
      january: 0,
      feb: 1,
      february: 1,
      mar: 2,
      march: 2,
      apr: 3,
      april: 3,
      may: 4,
      jun: 5,
      june: 5,
      jul: 6,
      july: 6,
      aug: 7,
      august: 7,
      sep: 8,
      sept: 8,
      september: 8,
      oct: 9,
      october: 9,
      nov: 10,
      november: 10,
      dec: 11,
      december: 11,
    };

    const timestamps = matches.map((match) => {
      const monthName = match[1].toLowerCase();
      const year = Number(match[2]);
      const month = monthMap[monthName];
      if (month === undefined || Number.isNaN(year)) return 0;
      return new Date(year, month, 1).getTime();
    });

    return Math.max(...timestamps);
  };

  const filters = ["All", "Digital IC & RTL", "Full-Stack & Web", "Cybersecurity & Embedded"];

  const filteredProjects = useMemo(() => {
    let list = [...projects].sort(
      (a, b) => parseProjectDate(b.date) - parseProjectDate(a.date)
    );

    if (activeFilter === "All") return list;
    if (activeFilter === "Digital IC & RTL") {
      return list.filter((p) =>
        p.tags.some(
          (t) =>
            t.toLowerCase().includes("verilog") ||
            t.toLowerCase().includes("vhdl") ||
            t.toLowerCase().includes("digital ic") ||
            t.toLowerCase().includes("rtl") ||
            t.toLowerCase().includes("asic") ||
            t.toLowerCase().includes("processor") ||
            t.toLowerCase().includes("compiler") ||
            t.toLowerCase().includes("arbiter") ||
            t.toLowerCase().includes("fsm")
        )
      );
    }
    if (activeFilter === "Full-Stack & Web") {
      return list.filter((p) =>
        p.tags.some(
          (t) =>
            t.toLowerCase().includes("react") ||
            t.toLowerCase().includes("typescript") ||
            t.toLowerCase().includes("zustand") ||
            t.toLowerCase().includes("tanstack") ||
            t.toLowerCase().includes("tailwind") ||
            t.toLowerCase().includes(".net") ||
            t.toLowerCase().includes("asp") ||
            t.toLowerCase().includes("full") ||
            t.toLowerCase().includes("sql server") ||
            t.toLowerCase().includes("api") ||
            t.toLowerCase().includes("html") ||
            t.toLowerCase().includes("fastapi") ||
            t.toLowerCase().includes("python")
        )
      );
    }
    if (activeFilter === "Cybersecurity & Embedded") {
      return list.filter((p) =>
        p.tags.some(
          (t) =>
            t.toLowerCase().includes("zero-knowledge") ||
            t.toLowerCase().includes("cryptography") ||
            t.toLowerCase().includes("blockchain") ||
            t.toLowerCase().includes("docker") ||
            t.toLowerCase().includes("srp") ||
            t.toLowerCase().includes("8051") ||
            t.toLowerCase().includes("embedded") ||
            t.toLowerCase().includes("matlab") ||
            t.toLowerCase().includes("hardware") ||
            t.toLowerCase().includes("telecom") ||
            t.toLowerCase().includes("fpga")
        )
      );
    }
    return list;
  }, [activeFilter]);

  // Calculate current projects
  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / projectsPerPage));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const indexOfLast = safeCurrentPage * projectsPerPage;
  const indexOfFirst = indexOfLast - projectsPerPage;
  const currentProjects = filteredProjects.slice(indexOfFirst, indexOfLast);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setCurrentPage(1);
  };

  return (
    <section className="py-16 px-6 sm:px-10 lg:px-12 relative">
      {/* Section Header */}
      <div className="flex flex-col mb-10">
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-secondColor dark:text-cyan-400 uppercase mb-2">
          <span className="w-8 h-[2px] bg-cyan-500"></span>
          <span>Featured Work</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-textColor">
          Hardware & Software Projects
        </h2>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2.5 mb-10">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => handleFilterChange(filter)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
              activeFilter === filter
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/25"
                : "bg-slate-100 dark:bg-slate-800/80 text-textMuted hover:text-textColor hover:bg-slate-200 dark:hover:bg-slate-700/80 border border-cardBorder"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {currentProjects.map((project) => (
          <div
            key={project.id}
            className="glass-card rounded-2xl border border-cardBorder overflow-hidden hover:border-cyan-500/50 hover:shadow-cardHover transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              {/* Card Image with overlay */}
              <div className="relative h-60 sm:h-64 w-full overflow-hidden bg-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />

                {/* Subtle gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>

                {/* Quick overlay buttons */}
                <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 bg-black/40 backdrop-blur-xs transition-opacity duration-300">
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="w-11 h-11 rounded-full bg-cyan-500 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                      title="Live Demo"
                    >
                      <i className="fas fa-external-link-alt text-sm"></i>
                    </a>
                  )}
                  {project.links.swagger && (
                    <a
                      href={project.links.swagger}
                      target="_blank"
                      rel="noreferrer"
                      className="w-11 h-11 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                      title="Live API & Swagger Docs"
                    >
                      <i className="fas fa-file-code text-xs"></i>
                    </a>
                  )}
                  {project.links.report && (
                    <a
                      href={project.links.report}
                      target="_blank"
                      rel="noreferrer"
                      className="w-11 h-11 rounded-full bg-amber-600 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                      title="Technical Report (PDF)"
                    >
                      <i className="fas fa-file-pdf text-xs"></i>
                    </a>
                  )}
                  {project.links.video && (
                    <a
                      href={project.links.video}
                      target="_blank"
                      rel="noreferrer"
                      className="w-11 h-11 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                      title="Project Walkthrough Video"
                    >
                      <i className="fas fa-play text-xs"></i>
                    </a>
                  )}
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="w-11 h-11 rounded-full bg-slate-900/90 text-white border border-slate-700 flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                      title="GitHub Repository / Code"
                    >
                      <i className="fab fa-github text-base"></i>
                    </a>
                  )}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6">
                {/* Meta Row */}
                <div className="flex items-center justify-between text-xs text-textMuted mb-3">
                  <span className="flex items-center gap-1.5 font-medium">
                    <i className="far fa-calendar text-secondColor dark:text-cyan-400"></i>
                    {project.date}
                  </span>
                  {project.duration && (
                    <span className="flex items-center gap-1.5 font-medium">
                      <i className="far fa-clock text-orange-500"></i>
                      {project.duration}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold font-heading text-textColor mb-2 group-hover:text-secondColor dark:group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-textMuted text-sm leading-relaxed mb-5 line-clamp-3">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-cyan-500/10 text-secondColor dark:text-cyan-300 border border-cyan-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="px-6 pb-6 pt-2 border-t border-cardBorder flex items-center gap-2">
              {project.links.demo ? (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 px-3 rounded-xl text-xs font-bold text-center bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-sm hover:shadow-md hover:scale-[1.02] transition-all flex items-center justify-center gap-1.5"
                >
                  <i className="fas fa-arrow-up-right-from-square text-[11px]"></i>
                  <span>Live Preview</span>
                </a>
              ) : null}
              {project.links.swagger && (
                <a
                  href={project.links.swagger}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2.5 px-3 rounded-xl text-xs font-bold text-center bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white border border-emerald-500/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-1.5"
                  title="Live API & Swagger Docs"
                >
                  <i className="fas fa-file-code text-xs"></i>
                  <span>Swagger</span>
                </a>
              )}
              {project.links.report && (
                <a
                  href={project.links.report}
                  target="_blank"
                  rel="noreferrer"
                  className={`${
                    !project.links.demo ? "flex-1" : ""
                  } py-2.5 px-3 rounded-xl text-xs font-bold text-center bg-amber-500/10 text-amber-500 hover:bg-amber-500 hover:text-white border border-amber-500/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-1.5`}
                  title="Technical Report (PDF)"
                >
                  <i className="fas fa-file-pdf text-xs"></i>
                  <span>Report (PDF)</span>
                </a>
              )}
              {project.links.video && (
                <a
                  href={project.links.video}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2.5 px-3 rounded-xl text-xs font-bold text-center bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white border border-rose-500/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-1.5"
                  title="Watch Walkthrough Video"
                >
                  <i className="fas fa-video text-xs"></i>
                  <span>Video</span>
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold text-center bg-slate-100 dark:bg-slate-800 text-textColor border border-cardBorder hover:border-cyan-500/40 hover:scale-[1.02] transition-all flex items-center justify-center gap-1.5 ${
                    project.links.demo || project.links.report ? "flex-1" : "w-full"
                  }`}
                >
                  <i className="fab fa-github text-sm"></i>
                  <span>{project.links.demo ? "Source Code" : "View on GitHub"}</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modern Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={safeCurrentPage === 1}
            className="w-10 h-10 rounded-xl flex items-center justify-center border border-cardBorder bg-slate-100 dark:bg-slate-800/80 text-textColor disabled:opacity-30 hover:border-cyan-500 transition-colors"
            title="Previous Page"
          >
            <i className="fa-solid fa-chevron-left text-xs"></i>
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => setCurrentPage(i + 1)}
              className={`w-10 h-10 rounded-xl text-xs font-bold transition-all ${
                safeCurrentPage === i + 1
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/25"
                  : "border border-cardBorder bg-slate-100 dark:bg-slate-800/80 text-textMuted hover:text-textColor"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={safeCurrentPage === totalPages}
            className="w-10 h-10 rounded-xl flex items-center justify-center border border-cardBorder bg-slate-100 dark:bg-slate-800/80 text-textColor disabled:opacity-30 hover:border-cyan-500 transition-colors"
            title="Next Page"
          >
            <i className="fa-solid fa-chevron-right text-xs"></i>
          </button>
        </div>
      )}
    </section>
  );
}

export default Projects;
