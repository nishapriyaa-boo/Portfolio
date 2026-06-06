"use client";

import { motion } from "framer-motion";
import { Terminal, ArrowRight, Mail, Phone } from "lucide-react";
import Github from "./icons/Github";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 15 },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-[#040610] bg-cyber-grid bg-radial-glow">
      {/* Dynamic Background elements */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-[#8b5cf6]/10 rounded-full blur-[100px] pointer-events-none glow-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#0df5e3]/10 rounded-full blur-[120px] pointer-events-none glow-glow" style={{ animationDelay: "2s" }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start gap-6"
          >
            {/* Status Pill */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0df5e3]/10 border border-[#0df5e3]/30 text-xs font-mono text-[#0df5e3]">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
                Open to Full-Time Developer Roles
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.div variants={itemVariants} className="w-full">
              <h1 className="text-4xl md:text-6xl font-display font-black tracking-tight text-white leading-tight">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0df5e3] to-[#8b5cf6] font-extrabold">Nishapriyaa</span>
              </h1>
              <h2 className="text-2xl md:text-3xl font-display font-medium text-[#94a3b8] mt-2">
                Software Developer & Full-Stack Engineer
              </h2>
            </motion.div>

            {/* Core Tagline */}
            <motion.p 
              variants={itemVariants}
              className="text-lg text-[#94a3b8] leading-relaxed max-w-xl font-sans"
            >
              I bridge the gap between technical complexity and business solutions. Specializing in{" "}
              <span className="text-white font-semibold underline decoration-[#0df5e3] decoration-2">Java Full-Stack</span> and{" "}
              <span className="text-white font-semibold underline decoration-[#8b5cf6] decoration-2">Python</span>, 
              building efficient applications with database optimizations and automated workflows.
            </motion.p>

            {/* Quick Contacts */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 text-xs font-mono text-[#94a3b8] mt-2">
              <a href="mailto:nishapriyaa1309@gmail.com" className="flex items-center gap-1.5 hover:text-[#0df5e3] transition-colors">
                <Mail className="w-4 h-4" /> nishapriyaa1309@gmail.com
              </a>
              <a href="tel:9444562815" className="flex items-center gap-1.5 hover:text-[#0df5e3] transition-colors">
                <Phone className="w-4 h-4" /> +91 9444562815
              </a>
              <a href="https://github.com/nishapriyaa-boo" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-[#0df5e3] transition-colors">
                <Github className="w-4 h-4" /> github.com/nishapriyaa-boo
              </a>
            </motion.div>

            {/* Action Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mt-4 w-full sm:w-auto">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0df5e3] to-[#0cbcae] hover:from-[#63fffa] hover:to-[#0df5e3] text-[#040610] font-semibold text-sm transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(13,245,227,0.4)]"
              >
                Try Project Simulators
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white font-medium text-sm transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Get in Touch
              </a>
            </motion.div>
          </motion.div>

          {/* Interactive Shell Preview / Decorative Widget */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.5 }}
            className="lg:col-span-5 hidden lg:block"
          >
            <div className="terminal-window rounded-xl border border-white/10 shadow-2xl overflow-hidden max-w-md mx-auto">
              <div className="bg-white/5 px-4 py-3 border-b border-white/5 flex items-center justify-between">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-[11px] font-mono text-[#64748b]">bash - nishapriyaa.sh</span>
                <Terminal className="w-4 h-4 text-[#64748b]" />
              </div>
              <div className="p-5 text-left text-xs font-mono text-[#94a3b8] space-y-4">
                <div>
                  <span className="text-[#0df5e3]">&gt;</span> <span className="text-white">whoami</span>
                  <p className="text-[#8b5cf6] mt-1">nishapriyaa (Developer, Problem Solver)</p>
                </div>
                <div>
                  <span className="text-[#0df5e3]">&gt;</span> <span className="text-white">cat skills.json</span>
                  <div className="grid grid-cols-2 gap-x-2 gap-y-1 mt-1 text-[11px] text-[#64748b]">
                    <span>- Java Full-Stack</span>
                    <span>- Python</span>
                    <span>- JavaScript</span>
                    <span>- SQL / DB Opt</span>
                    <span>- Accops / EOPS</span>
                    <span>- Troubleshooting</span>
                  </div>
                </div>
                <div>
                  <span className="text-[#0df5e3]">&gt;</span> <span className="text-white">systemctl status core</span>
                  <p className="text-emerald-400 mt-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    [Active] Ready for full-time role
                  </p>
                </div>
                <div className="pt-2 border-t border-white/5 text-[10px] text-[#64748b] flex justify-between items-center">
                  <span>Datamark, Teleperformance alumni</span>
                  <span className="text-[#0df5e3]">LATEST_LOG_OK</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-xs text-[#64748b] pointer-events-none">
        <span className="font-mono uppercase tracking-widest text-[10px]">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-white/20 flex justify-center p-1"
        >
          <div className="w-1.5 h-2 bg-[#0df5e3] rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
