import "/src/index.css";
import Form from "./Form";
import { useState } from "react";

function Contact() {
  const [copiedField, setCopiedField] = useState(null);

  const copyToClipboard = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const contactMethods = [
    {
      title: "Email Address",
      value: "nadanadaashraf25@gmail.com",
      display: "nadanadaashraf25@gmail.com",
      icon: "fa-solid fa-envelope",
      color: "from-cyan-500 to-blue-600",
      type: "email",
    },
    {
      title: "Phone & WhatsApp",
      value: "+201143942227",
      display: "+20 114 394 2227",
      icon: "fa-brands fa-whatsapp",
      color: "from-emerald-500 to-teal-600",
      href: "https://wa.me/201143942227",
      type: "link",
    },
    {
      title: "Current Location",
      value: "Cairo, Egypt",
      display: "Cairo, Egypt",
      icon: "fa-solid fa-location-dot",
      color: "from-orange-500 to-rose-500",
      type: "text",
    },
  ];

  return (
    <div className="py-12 sm:py-16 px-5 sm:px-10 lg:px-12 relative">
      {/* Section Header */}
      <div className="flex flex-col mb-10">
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-secondColor dark:text-cyan-400 uppercase mb-2">
          <span className="w-8 h-[2px] bg-cyan-500"></span>
          <span>// 08. Get In Touch</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-textColor tracking-tight">
          Let's Build Something Exceptional Together
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Left Side: Contact Information & Cards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 sm:p-7 rounded-3xl bg-white/90 dark:bg-slate-800/40 border border-slate-200/90 dark:border-cardBorder shadow-xs">
            <h3 className="text-lg sm:text-xl font-bold font-heading text-textColor mb-2">
              Let's Connect
            </h3>
            <p className="text-textMuted text-xs sm:text-sm leading-relaxed mb-6">
              Available for full-time engineering roles, RTL & ASIC opportunities, full-stack software development, and technical consulting.
            </p>

            <div className="space-y-3">
              {contactMethods.map((method) => (
                <div
                  key={method.title}
                  className="p-3.5 sm:p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-cardBorder flex items-center justify-between gap-3 hover:border-cyan-500/40 transition-colors group shadow-xs overflow-hidden"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div
                      className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${method.color} text-white flex items-center justify-center text-sm shadow-sm flex-shrink-0`}
                    >
                      <i className={method.icon}></i>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-semibold text-textMuted uppercase tracking-wider">
                        {method.title}
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-textColor truncate" title={method.display}>
                        {method.display}
                      </div>
                    </div>
                  </div>

                  {method.type === "email" && (
                    <button
                      onClick={() => copyToClipboard(method.value, "email")}
                      className="w-9 h-9 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-textMuted hover:text-cyan-500 dark:hover:text-cyan-400 border border-slate-200 dark:border-cardBorder text-xs transition-colors cursor-pointer flex-shrink-0 shadow-xs flex items-center justify-center"
                      title="Copy Email"
                    >
                      <i
                        className={
                          copiedField === "email"
                            ? "fa-solid fa-check text-emerald-500"
                            : "fa-regular fa-copy"
                        }
                      ></i>
                    </button>
                  )}

                  {method.type === "link" && (
                    <a
                      href={method.href}
                      target="_blank"
                      rel="noreferrer"
                      className="w-9 h-9 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-textMuted hover:text-emerald-500 dark:hover:text-emerald-400 border border-slate-200 dark:border-cardBorder text-xs transition-colors flex-shrink-0 shadow-xs flex items-center justify-center"
                      title="Open WhatsApp"
                    >
                      <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="lg:col-span-7">
          <Form />
        </div>
      </div>
    </div>
  );
}

export default Contact;
