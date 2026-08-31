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
      actionIcon: "fa-regular fa-copy",
      color: "from-cyan-500 to-blue-600",
      type: "email",
    },
    {
      title: "Phone & WhatsApp",
      value: "+201143942227",
      display: "+20 114 394 2227",
      icon: "fa-brands fa-whatsapp",
      actionIcon: "fa-solid fa-arrow-up-right-from-square",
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
    <section className="py-16 px-6 sm:px-10 lg:px-12 relative">
      {/* Section Header */}
      <div className="flex flex-col mb-12">
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-secondColor dark:text-cyan-400 uppercase mb-2">
          <span className="w-8 h-[2px] bg-cyan-500"></span>
          <span>Get In Touch</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-textColor">
          Let's Build Something Great Together
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Contact Information & Cards */}
        <div className="lg:col-span-5 space-y-5">
          <div className="glass-card rounded-2xl p-6 sm:p-7 border border-cardBorder">
            <h3 className="text-xl font-bold font-heading text-textColor mb-2">
              Let's Connect
            </h3>
            <p className="text-textMuted text-sm leading-relaxed mb-6">
              I’m available for full-time engineering roles, freelance software development, and technical collaborations. Reach out via email, phone, or the contact form.
            </p>

            <div className="space-y-3.5">
              {contactMethods.map((method) => (
                <div
                  key={method.title}
                  className="glass-card p-3.5 sm:p-4 rounded-xl border border-cardBorder flex items-center justify-between hover:border-cyan-500/40 transition-colors group"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${method.color} text-white flex items-center justify-center text-base shadow-sm`}
                    >
                      <i className={method.icon}></i>
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold text-textMuted uppercase tracking-wider">
                        {method.title}
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-textColor break-all">
                        {method.display}
                      </div>
                    </div>
                  </div>

                  {method.type === "email" && (
                    <button
                      onClick={() => copyToClipboard(method.value, "email")}
                      className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-textMuted hover:text-cyan-400 text-xs transition-colors"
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
                      className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-textMuted hover:text-emerald-400 text-xs transition-colors"
                      title="Open WhatsApp"
                    >
                      <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Social Profiles Card */}
          <div className="glass-card rounded-2xl p-6 border border-cardBorder">
            <h4 className="text-sm font-bold font-heading uppercase tracking-wider text-textColor mb-3">
              Social Profiles
            </h4>
            <div className="flex flex-wrap gap-2.5">
              <a
                href="https://www.linkedin.com/in/nada-ashraf-386223287/"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-textMuted hover:text-blue-500 border border-cardBorder flex items-center gap-2 text-xs font-semibold transition-colors"
              >
                <i className="fa-brands fa-linkedin-in text-sm"></i>
                <span>LinkedIn</span>
              </a>

              <a
                href="https://github.com/nadaashraf25003"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-textMuted hover:text-cyan-400 border border-cardBorder flex items-center gap-2 text-xs font-semibold transition-colors"
              >
                <i className="fa-brands fa-github text-sm"></i>
                <span>GitHub</span>
              </a>

              <a
                href="https://wa.me/201143942227"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-textMuted hover:text-emerald-400 border border-cardBorder flex items-center gap-2 text-xs font-semibold transition-colors"
              >
                <i className="fa-brands fa-whatsapp text-sm"></i>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="lg:col-span-7">
          <Form />
        </div>
      </div>
    </section>
  );
}

export default Contact;
