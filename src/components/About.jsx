"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, BrainCircuit, HeartHandshake } from "lucide-react";
import { resumeData } from "../utils/resumeData";

export default function About() {
  const cards = [
    {
      icon: BrainCircuit,
      title: "Core Competencies",
      desc: "Object-Oriented Programming (OOP), Agile Methodologies, Technical Troubleshooting, Data Analysis.",
      color: "text-[#0df5e3]",
      border: "hover:border-[#0df5e3]/30"
    },
    {
      icon: GraduationCap,
      title: "Academic Foundation",
      desc: "B.E. in Electronics & Communication (Panimalar, 2022). Deep understanding of signal systems & embedded logic.",
      color: "text-[#8b5cf6]",
      border: "hover:border-[#8b5cf6]/30"
    },
    {
      icon: Award,
      title: "Specialized Training",
      desc: "Certified Java Full-Stack Developer (QSpiders, 2023). Core Java, Advanced J2EE, SQL, Web Tech, & SDLC lifecycle.",
      color: "text-amber-400",
      border: "hover:border-amber-400/30"
    },
    {
      icon: HeartHandshake,
      title: "Aspirations & Drive",
      desc: "Quick learner eager to explore SaaS support, CRM structures, cloud workflows, and help customers solve issues.",
      color: "text-emerald-400",
      border: "hover:border-emerald-400/30"
    }
  ];

  return (
    <section id="about" className="relative py-24 bg-[#050716] overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-cyber-grid opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Detail */}
          <div className="lg:col-span-5 flex flex-col items-start gap-5">
            <span className="text-xs font-mono tracking-widest text-[#8b5cf6] uppercase">
              Professional Overview
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-black text-white">
              Bridging Tech & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] to-[#0df5e3]">Solutions</span>
            </h2>
            <p className="text-sm md:text-base text-[#94a3b8] leading-relaxed">
              I am a detail-oriented and analytical software developer who thrives at translating complex technical logic into solid business outcomes. 
            </p>
            <p className="text-sm md:text-base text-[#94a3b8] leading-relaxed">
              With experience managing data transmissions (EDI) at Datamark and logistics coordination at Teleperformance, I bring a unique mix of coding precision and hands-on system troubleshooting expertise.
            </p>
            <div className="w-16 h-[2px] bg-[#0df5e3] mt-2" />
          </div>

          {/* Right Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={idx}
                  className={`glass-panel p-5 border-white/5 bg-[#0a0f25]/20 hover:bg-[#0a0f25]/45 transition-all duration-300 ${card.border}`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-2 rounded-lg bg-white/5 border border-white/5 ${card.color}`}>
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <h4 className="font-display font-bold text-sm text-white">
                      {card.title}
                    </h4>
                  </div>
                  <p className="text-xs text-[#94a3b8] leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
