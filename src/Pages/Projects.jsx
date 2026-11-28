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

  const filters = [
    { label: "All", key: "All" },
    { label: "Digital IC & RTL", key: "Digital IC & RTL" },
    { label: "Full-Stack & Web", key: "Full-Stack & Web" },
    { label: "Embedded & Security", key: "Cybersecurity & Embedded" },
  ];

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

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / projectsPerPage));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const indexOfLast = safeCurrentPage * projectsPerPage;
  const indexOfFirst = indexOfLast - projectsPerPage;
  const currentProjects = filteredProjects.slice(indexOfFirst, indexOfLast);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setCurrentPage(1);
  };

  const getDomainBadge = (tags) => {
    const isRtl = tags.some((t) =>
      ["verilog", "vhdl", "rtl", "asic", "synopsys"].some((k) =>
        t.toLowerCase().includes(k)
      )
    );
    if (isRtl) {
      return {
        label: "ASIC & RTL",
        classes: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border-cyan-500/30",
        icon: "fa-solid fa-microchip",
      };
    }
    const isWeb = tags.some((t) =>
      ["react", ".net", "full-stack", "asp", "sql server"].some((k) =>
        t.toLowerCase().includes(k)
      )
    );
    if (isWeb) {
      return {
        label: "Full-Stack System",
        classes: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
        icon: "fa-solid fa-layer-group",
      };
    }
    return {
      label: "Hardware / Embedded",
      classes: "bg-orange-500/15 text-orange-600 dark:text-orange-400 border-orange-500/30",
      icon: "fa-solid fa-plug",
    };
  };

  return (
    <div className="py-12 sm:py-16 px-5 sm:px-10 lg:px-12 relative">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-secondColor dark:text-cyan-400 uppercase mb-2">
            <span className="w-8 h-[2px] bg-cyan-500"></span>
            <span>// 02. Showcase</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-textColor tracking-tight">
            Featured Engineering Projects
          </h2>
        </div>

        <span className="text-xs font-mono font-semibold text-textMuted">
          Showing {currentProjects.length} of {filteredProjects.length} Projects
        </span>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {filters.map((f) => {
          const active = activeFilter === f.key;
          return (
            <button
              key={f.key}
              onClick={() => handleFilterChange(f.key)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                active
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/25"
                  : "bg-white dark:bg-slate-800/80 text-textMuted hover:text-textColor hover:bg-slate-100 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-cardBorder shadow-xs"
              }`}
            >
              <span>{f.label}</span>
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-10">
        {currentProjects.map((project) => {
          const badge = getDomainBadge(project.tags);
          return (
            <div
              key={project.id}
              className="rounded-3xl border border-slate-200/90 dark:border-cardBorder overflow-hidden bg-white/90 dark:bg-slate-800/40 hover:border-cyan-500/50 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group shadow-xs"
            >
              <div>
                {/* Image Container with Badge & Hover Overlay */}
                <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Top Domain Badge */}
                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider backdrop-blur-md border ${badge.classes}`}>
                      <i className={badge.icon}></i>
                      <span>{badge.label}</span>
                    </span>
                  </div>

                  {/* Gradient bottom mask */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent opacity-80"></div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  {/* Meta row */}
                  <div className="flex items-center justify-between text-xs text-textMuted mb-2.5">
                    <span className="flex items-center gap-1.5 font-medium">
                      <i className="far fa-calendar text-cyan-500 dark:text-cyan-400"></i>
                      {project.date}
                    </span>
                    {project.duration && (
                      <span className="flex items-center gap-1.5 font-medium">
                        <i className="far fa-clock text-orange-500 dark:text-orange-400"></i>
                        {project.duration}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold font-heading text-textColor mb-2 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-textMuted text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {project.tags.slice(0, 6).map((tag, index) => (
                      <span
                        key={index}
                        className="px-2.5 py-0.5 rounded-lg text-[11px] font-mono font-medium bg-slate-100 dark:bg-slate-900/60 text-slate-700 dark:text-textMuted border border-slate-200 dark:border-cardBorder"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 6 && (
                      <span className="px-2 py-0.5 rounded-lg text-[10px] text-textMuted">
                        +{project.tags.length - 6} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="px-6 pb-6 pt-2 border-t border-slate-200 dark:border-cardBorder flex flex-wrap items-center gap-2">
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 min-w-[120px] py-2.5 px-3 rounded-xl text-xs font-bold text-center bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-sm hover:scale-[1.02] transition-all flex items-center justify-center gap-1.5"
                  >
                    <i className="fas fa-arrow-up-right-from-square text-[11px]"></i>
                    <span>Live Preview</span>
                  </a>
                )}
                {project.links.swagger && (
                  <a
                    href={project.links.swagger}
                    target="_blank"
                    rel="noreferrer"
                    className="py-2.5 px-3 rounded-xl text-xs font-bold text-center bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500 hover:text-white border border-emerald-500/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-1.5"
                    title="Live API & Swagger Docs"
                  >
                    <i className="fas fa-file-code text-xs"></i>
                    <span>Swagger API</span>
                  </a>
                )}
                {project.links.report && (
                  <a
                    href={project.links.report}
                    target="_blank"
                    rel="noreferrer"
                    className={`${
                      !project.links.demo ? "flex-1" : ""
                    } py-2.5 px-3 rounded-xl text-xs font-bold text-center bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500 hover:text-white border border-amber-500/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-1.5`}
                    title="Technical Report (PDF)"
                  >
                    <i className="fas fa-file-pdf text-xs"></i>
                    <span>Report (PDF)</span>
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className={`py-2.5 px-3.5 rounded-xl text-xs font-bold text-center bg-white dark:bg-slate-800 text-textColor border border-slate-200 dark:border-cardBorder hover:border-cyan-500/40 hover:scale-[1.02] transition-all flex items-center justify-center gap-1.5 shadow-xs ${
                      !project.links.demo && !project.links.report ? "w-full" : ""
                    }`}
                  >
                    <i className="fab fa-github text-sm"></i>
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modern Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={safeCurrentPage === 1}
            className="w-10 h-10 rounded-xl flex items-center justify-center border border-slate-200 dark:border-cardBorder bg-white dark:bg-slate-800/80 text-textColor disabled:opacity-30 hover:border-cyan-500 transition-colors cursor-pointer shadow-xs"
            title="Previous Page"
          >
            <i className="fa-solid fa-chevron-left text-xs"></i>
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => setCurrentPage(i + 1)}
              className={`w-10 h-10 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs ${
                safeCurrentPage === i + 1
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/25"
                  : "border border-slate-200 dark:border-cardBorder bg-white dark:bg-slate-800/80 text-textMuted hover:text-textColor"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={safeCurrentPage === totalPages}
            className="w-10 h-10 rounded-xl flex items-center justify-center border border-slate-200 dark:border-cardBorder bg-white dark:bg-slate-800/80 text-textColor disabled:opacity-30 hover:border-cyan-500 transition-colors cursor-pointer shadow-xs"
            title="Next Page"
          >
            <i className="fa-solid fa-chevron-right text-xs"></i>
          </button>
        </div>
      )}
    </div>
  );
}

export default Projects;
