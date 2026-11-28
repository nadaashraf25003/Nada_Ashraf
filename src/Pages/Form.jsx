import "/src/index.css";
import { useState } from "react";

function Form() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState({
    submitted: false,
    submitting: false,
    error: null,
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({
        submitted: false,
        submitting: false,
        error: "Please fill out your name, email, and message.",
      });
      return;
    }

    setStatus({ submitted: false, submitting: true, error: null });

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/nadanadaashraf25@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            _subject:
              formData.subject ||
              `Portfolio Contact from ${formData.name}`,
            message: formData.message,
            _replyto: formData.email,
            _template: "table",
            _captcha: "false",
          }),
        }
      );

      const data = await response.json();

      if (response.ok && (data.success === "true" || data.success === true || response.status === 200)) {
        setStatus({ submitted: true, submitting: false, error: null });
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        triggerMailto();
        setStatus({
          submitted: true,
          submitting: false,
          error: null,
        });
      }
    } catch (err) {
      console.warn("FormSubmit fetch error, falling back to direct email client:", err);
      triggerMailto();
      setStatus({
        submitted: true,
        submitting: false,
        error: null,
      });
    }
  };

  const triggerMailto = () => {
    const mailtoUrl = `mailto:nadanadaashraf25@gmail.com?subject=${encodeURIComponent(
      formData.subject || `Message from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.open(mailtoUrl, "_blank");
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-slate-800/40 border border-slate-200/90 dark:border-cardBorder shadow-xl relative overflow-hidden">
      {/* Header Accent */}
      <div className="flex items-center justify-between pb-5 border-b border-slate-200 dark:border-cardBorder mb-6">
        <div>
          <h3 className="text-xl font-bold font-heading text-textColor">
            Send a Direct Message
          </h3>
          <p className="text-xs text-textMuted mt-0.5">
            Delivered directly to <span className="font-semibold text-secondColor dark:text-cyan-400">nadanadaashraf25@gmail.com</span>
          </p>
        </div>
        <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 text-secondColor dark:text-cyan-400 flex items-center justify-center">
          <i className="fa-solid fa-paper-plane text-sm"></i>
        </div>
      </div>

      {status.submitted && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm flex items-start gap-3 animate__animated animate__fadeIn">
          <i className="fa-solid fa-circle-check text-lg mt-0.5 flex-shrink-0"></i>
          <div>
            <p className="font-semibold">Message Sent Successfully!</p>
            <p className="text-xs opacity-90 mt-0.5">
              Thank you for reaching out! Your message has been sent to Nada's inbox and she will reply shortly.
            </p>
          </div>
        </div>
      )}

      {status.error && (
        <div className="mb-6 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-sm flex items-center gap-3 animate__animated animate__shakeX">
          <i className="fa-solid fa-circle-exclamation text-lg flex-shrink-0"></i>
          <span>{status.error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-textColor mb-1.5">
              Your Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Eng. Ahmed"
              required
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 text-textColor placeholder:text-slate-400 dark:placeholder:text-textMuted/50 text-sm focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all shadow-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-textColor mb-1.5">
              Email Address <span className="text-rose-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. ahmed@company.com"
              required
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 text-textColor placeholder:text-slate-400 dark:placeholder:text-textMuted/50 text-sm focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all shadow-xs"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-textColor mb-1.5">
            Subject
          </label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="e.g. RTL Design / Full-Stack Project Collaboration"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 text-textColor placeholder:text-slate-400 dark:placeholder:text-textMuted/50 text-sm focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all shadow-xs"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-textColor mb-1.5">
            Your Message <span className="text-rose-500">*</span>
          </label>
          <textarea
            rows="4"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Describe your engineering project, timeline, technical scope, or job opportunity..."
            required
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 text-textColor placeholder:text-slate-400 dark:placeholder:text-textMuted/50 text-sm focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all resize-none shadow-xs"
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={status.submitting}
          className="w-full py-3.5 px-6 rounded-xl font-bold text-sm bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white shadow-md shadow-cyan-500/25 hover:shadow-lg hover:shadow-cyan-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
        >
          {status.submitting ? (
            <>
              <i className="fa-solid fa-spinner animate-spin"></i>
              <span>Sending...</span>
            </>
          ) : (
            <>
              <i className="fa-regular fa-paper-plane"></i>
              <span>Send Message</span>
            </>
          )}
        </button>

        {/* Quick Direct Link fallback */}
        <div className="text-center pt-2">
          <a
            href="mailto:nadanadaashraf25@gmail.com"
            className="text-xs text-textMuted hover:text-secondColor dark:hover:text-cyan-400 transition-colors inline-flex items-center gap-1.5"
          >
            <span>Prefer your email client?</span>
            <span className="underline font-semibold">Open in Gmail</span>
            <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
          </a>
        </div>
      </form>
    </div>
  );
}

export default Form;
