"use client";

import { useState, useEffect } from "react";
import { Menu, X, Terminal as TerminalIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#040610]/80 backdrop-blur-md border-b border-white/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group font-semibold text-lg tracking-wide">
          <TerminalIcon className="w-5 h-5 text-[#0df5e3] transition-transform group-hover:rotate-12" />
          <span className="font-display font-bold text-white group-hover:text-[#0df5e3] transition-colors">
            Nishapriyaa<span className="text-[#8b5cf6]">.dev</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-sm text-[#94a3b8] hover:text-[#0df5e3] font-mono tracking-wider uppercase transition-colors py-1 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#0df5e3] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href="#terminal"
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#0df5e3]/30 hover:border-[#0df5e3] bg-[#0df5e3]/5 text-[#0df5e3] text-xs font-mono tracking-wider uppercase transition-all duration-300 hover:shadow-[0_0_15px_rgba(13,245,227,0.2)]"
          >
            Launch Console
          </a>
        </div>

        {/* Mobile Nav Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-[#94a3b8] hover:text-white transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-b border-white/5 bg-[#040610]/95 backdrop-blur-lg overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-base font-mono text-[#94a3b8] hover:text-[#0df5e3] tracking-wide py-2 border-b border-white/5"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#terminal"
                onClick={() => setIsOpen(false)}
                className="inline-flex justify-center items-center gap-2 w-full px-4 py-3 rounded-lg border border-[#0df5e3]/30 bg-[#0df5e3]/5 text-[#0df5e3] text-sm font-mono tracking-wider uppercase transition-all"
              >
                Launch Console
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
