import "/src/index.css";
import { useState } from "react";
import { certifications } from "../../db";

function Achievements() {
  const [currentPage, setCurrentPage] = useState(1);
  const certificationsPerPage = 3;

  const sortedCertifications = [...certifications].sort((a, b) => {
    const yearA = Number(a.year) || 0;
    const yearB = Number(b.year) || 0;
    if (yearB !== yearA) return yearB - yearA;
    return b.id - a.id;
  });

  const totalPages = Math.ceil(sortedCertifications.length / certificationsPerPage);
  const indexOfLast = currentPage * certificationsPerPage;
  const indexOfFirst = indexOfLast - certificationsPerPage;
  const currentCertifications = sortedCertifications.slice(indexOfFirst, indexOfLast);

  return (
    <div className="py-12 sm:py-16 px-5 sm:px-10 lg:px-12 relative">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-secondColor dark:text-cyan-400 uppercase mb-2">
            <span className="w-8 h-[2px] bg-cyan-500"></span>
            <span>// 07. Credentials</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-textColor tracking-tight">
            Verified Certifications & Diplomas
          </h2>
        </div>

        <span className="text-xs font-mono font-semibold text-textMuted">
          {sortedCertifications.length} Credentials Verified
        </span>
      </div>

      {/* Certifications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {currentCertifications.map((cert) => (
          <div
            key={cert.id}
            className="certification_card rounded-3xl border border-slate-200/90 dark:border-cardBorder overflow-hidden bg-white/90 dark:bg-slate-800/40 hover:border-cyan-500/50 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group relative shadow-xs"
          >
            {/* Verified Badge */}
            <span className="verified-badge">
              <i className="fa-solid fa-circle-check text-[11px]"></i>
              <span>Verified</span>
            </span>

            <div>
              {/* Image Preview Container */}
              <div className="h-48 w-full bg-slate-900 overflow-hidden relative">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
              </div>

              {/* Card Body */}
              <div className="p-6">
                {/* Issuer & Year */}
                <div className="flex items-center justify-between text-xs text-textMuted mb-2">
                  <span className="font-semibold text-secondColor dark:text-cyan-400 flex items-center gap-1.5">
                    <i className="fa-solid fa-award text-xs"></i>
                    {cert.issuer}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900/60 text-xs font-mono font-medium text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-cardBorder">
                    {cert.year}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base sm:text-lg font-bold font-heading text-textColor mb-2 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                  {cert.title}
                </h3>

                {/* Optional Credential ID / Duration Row */}
                {(cert.credentialId || cert.duration) && (
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    {cert.credentialId && (
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-cyan-500/10 text-secondColor dark:text-cyan-300 border border-cyan-500/20">
                        ID: {cert.credentialId}
                      </span>
                    )}
                    {cert.duration && (
                      <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 dark:bg-slate-900/60 text-slate-700 dark:text-textMuted border border-slate-200 dark:border-cardBorder">
                        <i className="fa-regular fa-clock text-[10px] mr-1"></i>
                        {cert.duration}
                      </span>
                    )}
                  </div>
                )}

                {/* Description */}
                <p className="text-textMuted text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3">
                  {cert.description}
                </p>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {cert.skills &&
                    cert.skills.slice(0, 4).map((skill, index) => (
                      <span
                        key={index}
                        className="px-2 py-0.5 rounded-md text-[11px] font-mono font-medium bg-slate-100 dark:bg-slate-900/60 text-slate-700 dark:text-textMuted border border-slate-200 dark:border-cardBorder"
                      >
                        {skill}
                      </span>
                    ))}
                  {cert.skills && cert.skills.length > 4 && (
                    <span className="px-2 py-0.5 rounded-md text-[11px] text-textMuted">
                      +{cert.skills.length - 4}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Credential Action */}
            <div className="p-6 pt-0">
              {cert.link ? (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-center bg-white dark:bg-slate-800/90 text-textColor border border-slate-200 dark:border-cardBorder hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 hover:text-white hover:border-transparent transition-all flex items-center justify-center gap-2 shadow-xs"
                >
                  <i className="fa-solid fa-up-right-from-square text-[11px]"></i>
                  <span>View Verified Certificate</span>
                </a>
              ) : (
                <div className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-center bg-slate-100 dark:bg-slate-900/40 text-textMuted border border-slate-200 dark:border-cardBorder">
                  <span>Issued upon program completion</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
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
                currentPage === i + 1
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/25"
                  : "border border-slate-200 dark:border-cardBorder bg-white dark:bg-slate-800/80 text-textMuted hover:text-textColor"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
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

export default Achievements;
