"use client";

import { Terminal, Mail, Heart } from "lucide-react";
import Github from "./icons/Github";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#03040c] border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo and signature */}
        <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
          <Terminal className="w-4 h-4 text-[#0df5e3]" />
          <span>
            © {currentYear} Nishapriyaa. Handcrafted with Next.js & Tailwind.
          </span>
        </div>

        {/* Navigation backup */}
        <div className="flex flex-wrap justify-center gap-6 text-xs text-slate-500 font-mono">
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#skills" className="hover:text-white transition-colors">Skills</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#experience" className="hover:text-white transition-colors">Experience</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>

        {/* Contact links */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/nishapriyaa-boo"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-white/5 border border-white/5 text-slate-400 hover:text-white hover:border-white/10 transition-all"
            title="GitHub"
          >
            <Github className="w-4.5 h-4.5" />
          </a>
          <a
            href="mailto:nishapriyaa1309@gmail.com"
            className="p-2 rounded-lg bg-white/5 border border-white/5 text-slate-400 hover:text-white hover:border-white/10 transition-all"
            title="Email"
          >
            <Mail className="w-4.5 h-4.5" />
          </a>
        </div>
      </div>
      
      {/* Decorative center accent line */}
      <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-[#0df5e3]/30 to-transparent mx-auto mt-8" />
    </footer>
  );
}
