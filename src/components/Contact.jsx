"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, Send, ShieldCheck, MapPin } from "lucide-react";
import Github from "./icons/Github";
import { resumeData } from "../utils/resumeData";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all fields.");
      return;
    }
    setSubmitting(true);
    // Simulate sending message API latency
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
    }, 1200);
  };

  return (
    <section id="contact" className="relative py-24 bg-[#040610] overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        {/* Header */}
        <div className="mb-16 text-center md:text-left">
          <span className="text-xs font-mono tracking-widest text-[#0df5e3] uppercase block mb-3">
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-white">
            Connect With <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0df5e3] to-[#8b5cf6]">Me</span>
          </h2>
          <p className="text-[#94a3b8] mt-3 max-w-xl text-sm md:text-base">
            Have a project in mind, need operational systems troubleshooting help, or want to discuss full-time opportunities? Send a message directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Info Cards (Lg: col-span-5) */}
          <div className="lg:col-span-5 flex flex-col gap-4">

            {/* Info Card - Email */}
            <a
              href="mailto:nishapriyaa1309@gmail.com"
              className="glass-panel p-6 border-white/5 bg-[#0a0f25]/30 hover:border-[#0df5e3]/30 hover:bg-[#0df5e3]/5 transition-all duration-300 flex items-center gap-4 group"
            >
              <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-[#0df5e3] group-hover:bg-[#0df5e3]/10 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase">Email Me</span>
                <h4 className="font-display font-bold text-sm text-white mt-0.5 group-hover:text-[#0df5e3] transition-colors">
                  nishapriyaa1309@gmail.com
                </h4>
              </div>
            </a>

            {/* Info Card - Phone */}
            <a
              href="tel:9444562815"
              className="glass-panel p-6 border-white/5 bg-[#0a0f25]/30 hover:border-[#8b5cf6]/30 hover:bg-[#8b5cf6]/5 transition-all duration-300 flex items-center gap-4 group"
            >
              <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-[#8b5cf6] group-hover:bg-[#8b5cf6]/10 transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase">Call / WhatsApp</span>
                <h4 className="font-display font-bold text-sm text-white mt-0.5 group-hover:text-[#8b5cf6] transition-colors">
                  +91 9444562815
                </h4>
              </div>
            </a>

            {/* Info Card - Github */}
            <a
              href="https://github.com/nishapriyaa-boo"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel p-6 border-white/5 bg-[#0a0f25]/30 hover:border-[#0df5e3]/30 hover:bg-[#0df5e3]/5 transition-all duration-300 flex items-center gap-4 group"
            >
              <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-[#0df5e3] group-hover:bg-[#0df5e3]/10 transition-colors">
                <Github className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase">GitHub Profile</span>
                <h4 className="font-display font-bold text-sm text-white mt-0.5 group-hover:text-[#0df5e3] transition-colors">
                  github.com/nishapriyaa-boo
                </h4>
              </div>
            </a>

            {/* Info Card - Location */}
            <div className="glass-panel p-6 border-white/5 bg-[#0a0f25]/30 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-amber-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase">Location</span>
                <h4 className="font-display font-bold text-sm text-white mt-0.5">
                  Chennai, Tamil Nadu, India
                </h4>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form (Lg: col-span-7) */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 md:p-8 border-white/5 bg-[#0a0f25]/40 h-full flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5 w-full"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[11px] font-mono text-slate-400 block mb-1">Your Name</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="John Doe"
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-[#0df5e3]"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-mono text-slate-400 block mb-1">Your Email</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="john@example.com"
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-[#0df5e3]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-mono text-slate-400 block mb-1">Message</label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Say hello, describe your project, or ask about opportunities..."
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-[#0df5e3] resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-lg bg-gradient-to-r from-[#0df5e3] to-[#8b5cf6] hover:from-[#63fffa] hover:to-[#a78bfa] text-slate-900 font-semibold text-xs tracking-wider uppercase transition-all duration-300"
                    >
                      {submitting ? (
                        <div className="w-5 h-5 rounded-full border-2 border-slate-900 border-t-transparent animate-spin" />
                      ) : (
                        <>
                          Send Message
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-10 flex flex-col items-center gap-6"
                  >
                    <div className="p-4 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 animate-bounce">
                      <ShieldCheck className="w-10 h-10" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-display font-bold text-white">Transmission Successful</h4>
                      <p className="text-slate-400 text-xs mt-2 max-w-sm mx-auto">
                        {`Your message has been processed. I'll get back to you at <strong>${formData.email}</strong> shortly.`}
                      </p>
                    </div>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-lg border border-white/10 hover:border-white/20 text-xs font-mono text-slate-300 hover:text-white transition-colors"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
