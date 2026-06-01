import React, { useRef, useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { FiX, FiSend, FiCheckCircle, FiArrowUpRight } from "react-icons/fi";

const ContactModel = ({ isOpen, onClose }) => {
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'

  // Replace these with your EmailJS credentials
  const EMAILJS_SERVICE_ID = "service_5whzv99";
  const EMAILJS_TEMPLATE_ID = "template_mw8s3qm";
  const EMAILJS_PUBLIC_KEY = "VfSA9IhWaH04mP1kt";

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY,
      );

      setSubmitStatus("success");
      formRef.current.reset();

      // Close modal after 2 seconds on success
      setTimeout(() => {
        onClose();
        setSubmitStatus(null);
      }, 2000);
    } catch (error) {
      console.error("Email send failed:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-lg animate-fade-in min-h-screen md:min-h-full"
      onClick={onClose}
    >
      {/* Modal Container with proper scrolling */}
      <div
        className="relative w-full max-w-lg max-h-[90vh] bg-slate-900 rounded-2xl shadow-2xl border border-slate-700 animate-slide-up flex flex-col"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking modal
      >
        {/* Fixed Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-900 rounded-t-2xl flex-shrink-0">
          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Let's Connect
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Share your opportunity or professional message
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400 hover:text-white"
          >
            <FiX size={24} />
          </button>
        </div>

        {/* Scrollable Form Area */}
        <div className="overflow-y-auto flex-1 p-6 scrollbar-thin scrollbar-track-slate-800 scrollbar-thumb-teal-500">
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="user_name"
                required
                className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 text-white transition-all"
                placeholder="Your Name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                name="user_email"
                required
                className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 text-white transition-all"
                placeholder="company@gmail.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Company / Organization
              </label>
              <input
                type="text"
                name="user_company"
                className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 text-white transition-all"
                placeholder="Tech Corp Inc."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Subject *
              </label>
              <input
                type="text"
                name="subject"
                required
                className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 text-white transition-all"
                placeholder="Job Opportunity / Collaboration"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Message *
              </label>
              <textarea
                name="message"
                required
                rows="5"
                className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 text-white transition-all resize-y"
                placeholder="I have a Senior Full Stack Developer position that might interest you..."
              />
            </div>

            {/* Submit Status */}
            {submitStatus === "success" && (
              <div className="flex items-center gap-2 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400">
                <FiCheckCircle size={18} />
                <span className="text-sm">
                  Message sent successfully! I'll get back to you soon.
                </span>
              </div>
            )}

            {submitStatus === "error" && (
              <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400">
                <span className="text-sm">
                  Failed to send message. Please try again or email me directly.
                </span>
              </div>
            )}
          </form>
        </div>

        {/* Fixed Footer with Submit Button */}
        <div className="p-6 border-t border-slate-800 bg-slate-900 rounded-b-2xl flex-shrink-0">
          <button
            type="submit"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 px-6 py-3 rounded-xl font-bold shadow-lg shadow-teal-500/10 hover:shadow-teal-400/20 transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <FiSend size={18} />
                Send Message
                <FiArrowUpRight
                  size={16}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactModel;
