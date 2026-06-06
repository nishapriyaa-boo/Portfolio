"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Database, Layout, Settings, Cpu, Link as LinkIcon } from "lucide-react";
import { resumeData } from "../utils/resumeData";

export default function Skills() {
  const [activeSkill, setActiveSkill] = useState("Java");
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [connections, setConnections] = useState([]);
  
  const containerRef = useRef(null);
  const skillRefs = useRef({});
  const targetRefs = useRef({});

  const skills = resumeData.skills;
  const selectedSkillObj = skills.find((s) => s.name === activeSkill);

  // Group skills by category
  const categories = {
    "Programming Languages": { icon: Code2, color: "text-[#0df5e3]" },
    "Web Technologies": { icon: Layout, color: "text-[#8b5cf6]" },
    "Backend & Databases": { icon: Database, color: "text-[#0df5e3]" },
    "Tools & Systems": { icon: Settings, color: "text-[#8b5cf6]" },
    "Core Competencies": { icon: Cpu, color: "text-amber-400" },
  };

  // Re-calculate SVG connection paths when active/hovered skill changes, or when window resizes
  const calculatePaths = () => {
    if (!containerRef.current) return;
    
    const containerRect = containerRef.current.getBoundingClientRect();
    const currentSkillName = hoveredSkill || activeSkill;
    const skillObj = skills.find((s) => s.name === currentSkillName);
    
    if (!skillObj) {
      setConnections([]);
      return;
    }

    const skillEl = skillRefs.current[currentSkillName];
    if (!skillEl) return;
    
    const skillRect = skillEl.getBoundingClientRect();
    const startX = skillRect.right - containerRect.left;
    const startY = skillRect.top + skillRect.height / 2 - containerRect.top;

    const newConnections = [];

    // Find links in Projects
    skillObj.projects.forEach((projTitle) => {
      const targetEl = targetRefs.current[projTitle];
      if (targetEl) {
        const targetRect = targetEl.getBoundingClientRect();
        const endX = targetRect.left - containerRect.left;
        const endY = targetRect.top + targetRect.height / 2 - containerRect.top;
        newConnections.push({
          id: `proj-${projTitle}`,
          path: drawCurve(startX, startY, endX, endY),
        });
      }
    });

    // Find links in Experience
    skillObj.experience.forEach((expName) => {
      const targetEl = targetRefs.current[expName];
      if (targetEl) {
        const targetRect = targetEl.getBoundingClientRect();
        const endX = targetRect.left - containerRect.left;
        const endY = targetRect.top + targetRect.height / 2 - containerRect.top;
        newConnections.push({
          id: `exp-${expName}`,
          path: drawCurve(startX, startY, endX, endY),
        });
      }
    });

    setConnections(newConnections);
  };

  const drawCurve = (x1, y1, x2, y2) => {
    // Control points for bezier curve
    const controlOffset = Math.abs(x2 - x1) * 0.5;
    return `M ${x1} ${y1} C ${x1 + controlOffset} ${y1}, ${x2 - controlOffset} ${y2}, ${x2} ${y2}`;
  };

  useEffect(() => {
    // Allow rendering pipeline to complete before measuring positions
    const timeout = setTimeout(calculatePaths, 150);
    window.addEventListener("resize", calculatePaths);
    
    return () => {
      clearTimeout(timeout);
      window.removeEventListener("resize", calculatePaths);
    };
  }, [activeSkill, hoveredSkill]);

  const displayedSkill = hoveredSkill || activeSkill;
  const currentSkillData = skills.find((s) => s.name === displayedSkill);

  return (
    <section id="skills" className="relative py-24 bg-[#040610] overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-cyber-grid opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        {/* Header */}
        <div className="mb-16 text-center md:text-left">
          <span className="text-xs font-mono tracking-widest text-[#0df5e3] uppercase block mb-3">
            Interactive System
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-white">
            Skill-Link <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0df5e3] to-[#8b5cf6]">Matrix</span>
          </h2>
          <p className="text-[#94a3b8] mt-3 max-w-xl text-sm md:text-base">
            Click or hover any skill node on the left to trace its connections to projects and work experience. See exactly how and where each skill is applied.
          </p>
        </div>

        {/* Matrix Container */}
        <div ref={containerRef} className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 min-h-[500px]">
          
          {/* SVG Connector Layer */}
          <svg className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0">
            <defs>
              <linearGradient id="neon-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0df5e3" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.4" />
              </linearGradient>
            </defs>
            {connections.map((conn) => (
              <path
                key={conn.id}
                d={conn.path}
                className="connector-path active"
              />
            ))}
          </svg>

          {/* Left Column: Skills Nodes (Lg: col-span-7) */}
          <div className="lg:col-span-7 flex flex-col gap-6 z-10">
            {Object.entries(categories).map(([catName, catData]) => {
              const CatIcon = catData.icon;
              const catSkills = skills.filter((s) => s.category === catName);

              return (
                <div key={catName} className="glass-panel p-5 border border-white/5 bg-[#0a0f25]/30">
                  <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-2">
                    <CatIcon className={`w-4.5 h-4.5 ${catData.color}`} />
                    <h3 className="font-display font-bold text-xs uppercase tracking-wider text-slate-300">
                      {catName}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {catSkills.map((skill) => {
                      const isActive = activeSkill === skill.name;
                      const isHovered = hoveredSkill === skill.name;
                      return (
                        <button
                          key={skill.name}
                          ref={(el) => {
                            if (el) skillRefs.current[skill.name] = el;
                          }}
                          onClick={() => setActiveSkill(skill.name)}
                          onMouseEnter={() => setHoveredSkill(skill.name)}
                          onMouseLeave={() => setHoveredSkill(null)}
                          className={`px-3 py-2 text-xs font-mono font-medium rounded-lg border transition-all duration-300 flex items-center gap-2 relative ${
                            isActive
                              ? "bg-[#0df5e3]/10 border-[#0df5e3] text-[#0df5e3] shadow-[0_0_12px_rgba(13,245,227,0.15)]"
                              : isHovered
                              ? "bg-[#8b5cf6]/10 border-[#8b5cf6] text-[#8b5cf6]"
                              : "bg-white/5 border-white/5 text-slate-400 hover:border-white/10 hover:text-white"
                          }`}
                        >
                          {skill.name}
                          {(skill.projects.length > 0 || skill.experience.length > 0) && (
                            <LinkIcon className="w-3 h-3 opacity-60" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Connection Targets & Details (Lg: col-span-5) */}
          <div className="lg:col-span-5 flex flex-col gap-6 z-10">
            
            {/* Skill Detail Header */}
            <div className="glass-panel p-6 border-white/5 bg-[#0a0f25]/50 flex flex-col gap-3">
              <span className="text-[10px] font-mono tracking-widest text-[#8b5cf6] uppercase">
                Active Node Context
              </span>
              <div className="flex items-baseline justify-between">
                <h4 className="text-2xl font-display font-extrabold text-white">
                  {currentSkillData?.name}
                </h4>
                <span className="text-xs font-mono text-[#0df5e3]">
                  {currentSkillData?.category}
                </span>
              </div>
              <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mt-1">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${currentSkillData?.rating}%` }}
                  transition={{ duration: 0.5 }}
                  className="bg-gradient-to-r from-[#0df5e3] to-[#8b5cf6] h-full"
                />
              </div>
              <div className="flex justify-between text-[10px] font-mono text-slate-500">
                <span>Core Competence</span>
                <span>{currentSkillData?.rating}% Proficiency</span>
              </div>
            </div>

            {/* Target Cards */}
            <div className="flex flex-col gap-4">
              <span className="text-xs font-mono tracking-wider text-slate-400">
                Linked Project & Experience Nodes:
              </span>

              {/* Dynamic Projects Targets */}
              {resumeData.projects.map((proj) => {
                const isLinked = currentSkillData?.projects.includes(proj.title);
                return (
                  <div
                    key={proj.title}
                    ref={(el) => {
                      if (el) targetRefs.current[proj.title] = el;
                    }}
                    className={`glass-panel p-4 border transition-all duration-500 relative overflow-hidden ${
                      isLinked
                        ? "border-[#0df5e3] bg-[#0df5e3]/5 shadow-[0_0_15px_rgba(13,245,227,0.1)] translate-x-2"
                        : "border-white/5 bg-[#0a0f25]/20 opacity-40"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h5 className="font-display font-bold text-sm text-white">{proj.title}</h5>
                        <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">
                          {proj.bullets[0]}
                        </p>
                      </div>
                      {isLinked && (
                        <span className="text-[9px] font-mono bg-[#0df5e3]/20 text-[#0df5e3] px-2 py-0.5 rounded border border-[#0df5e3]/30">
                          Active Link
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Dynamic Experience Targets */}
              {/* Combine job company names & EDI/EU subdivisions for clean targeting */}
              {[
                { name: "Teleperformance", label: "Teleperformance Operations" },
                { name: "Datamark - EDI Project", label: "Datamark - EDI Integration" },
                { name: "Datamark - EU Project", label: "Datamark - EU Enterprise Workflows" },
                { name: "QSpiders Software Testing Training Institute", label: "QSpiders Certified Developer Program" }
              ].map((exp) => {
                // Find matching experience based on resumeData linkage string
                const isLinked = currentSkillData?.experience.some(e => 
                  exp.name.toLowerCase().includes(e.toLowerCase()) || 
                  e.toLowerCase().includes(exp.name.split(" - ")[0].toLowerCase())
                );
                
                return (
                  <div
                    key={exp.name}
                    ref={(el) => {
                      if (el) targetRefs.current[exp.name] = el;
                    }}
                    className={`glass-panel p-4 border transition-all duration-500 relative overflow-hidden ${
                      isLinked
                        ? "border-[#8b5cf6] bg-[#8b5cf6]/5 shadow-[0_0_15px_rgba(139,92,246,0.1)] translate-x-2"
                        : "border-white/5 bg-[#0a0f25]/20 opacity-40"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h5 className="font-display font-bold text-sm text-white">{exp.label}</h5>
                        <span className="text-[9px] font-mono text-slate-500 block mt-1">
                          Workplace Context
                        </span>
                      </div>
                      {isLinked && (
                        <span className="text-[9px] font-mono bg-[#8b5cf6]/20 text-[#a78bfa] px-2 py-0.5 rounded border border-[#8b5cf6]/30">
                          Active Link
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            
          </div>

        </div>
      </div>
    </section>
  );
}
