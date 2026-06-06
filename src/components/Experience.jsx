"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, MapPin, Calendar, GitCompare, Landmark, Plane, ShieldCheck, ArrowRight } from "lucide-react";
import { resumeData } from "../utils/resumeData";

export default function Experience() {
  const [activeRole, setActiveRole] = useState(0); // 0 = Datamark, 1 = Teleperformance
  const [activeFlowStep, setActiveFlowStep] = useState(null);

  const expData = resumeData.experience;

  // Custom workflow details for visual rendering
  const workflows = [
    {
      company: "Datamark",
      title: "EDI & EU Process Workflow Traces",
      processes: [
        {
          name: "EDI Transmission Pipeline",
          steps: [
            { id: 1, title: "Accops Link Entry", desc: "Intake of electronic business documents from global partners." },
            { id: 2, title: "Validation Gate", desc: "Utilize FedEx Net & ECIS platforms to audit control numbers." },
            { id: 3, title: "Zero-Error Send", desc: "Data packets verified and securely transmitted with zero failures." }
          ]
        },
        {
          name: "EU Billing Adjustment Route",
          steps: [
            { id: 1, title: "Query Entry System", desc: "Billing/technical inquiry received and escalated by customer." },
            { id: 2, title: "System Workflow check", desc: "Audit query inside EOPS, ECAM and People Directory." },
            { id: 3, title: "Financial Adjustment", desc: "Calculate & execute credits, debits, or rebills following revenue codes." }
          ]
        }
      ]
    },
    {
      company: "Teleperformance",
      title: "Air Cargo Booking Operations",
      processes: [
        {
          name: "General & Perishable Booking",
          steps: [
            { id: 1, title: "Customer Booking Request", desc: "Receive cargo specifications, sizes, and shipping parameters." },
            { id: 2, title: "iCargo Booking Node", desc: "Co-ordinate and secure flight space on the iCargo network." },
            { id: 3, title: "Ops Team Coordination", desc: "Communicate with airline operations to align schedules & resolve issues." },
            { id: 4, title: "Operational Delivery", desc: "Track cargo logs and update internal/external stakeholders." }
          ]
        }
      ]
    }
  ];

  return (
    <section id="experience" className="relative py-24 bg-[#040610] overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        
        {/* Header */}
        <div className="mb-16 text-center md:text-left">
          <span className="text-xs font-mono tracking-widest text-[#0df5e3] uppercase block mb-3">
            Career History
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-white">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0df5e3] to-[#8b5cf6]">Journey</span>
          </h2>
          <p className="text-[#94a3b8] mt-3 max-w-xl text-sm md:text-base">
            Detailed operations work showing my capability in systems integration, technical adjustments, and cross-team communications.
          </p>
        </div>

        {/* Roles Selector & Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Side: Role Tabs Selector (Lg: col-span-4) */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {expData.map((exp, idx) => (
              <button
                key={exp.company}
                onClick={() => {
                  setActiveRole(idx);
                  setActiveFlowStep(null);
                }}
                className={`w-full text-left p-5 rounded-xl border transition-all duration-300 flex items-center justify-between group ${
                  activeRole === idx
                    ? "bg-[#0df5e3]/10 border-[#0df5e3] shadow-[0_0_15px_rgba(13,245,227,0.1)]"
                    : "bg-[#0a0f25]/30 border-white/5 hover:border-white/10"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg border ${
                    activeRole === idx ? "bg-[#0df5e3]/20 border-[#0df5e3]/30 text-[#0df5e3]" : "bg-white/5 border-white/5 text-slate-400"
                  }`}>
                    <Briefcase className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-white group-hover:text-[#0df5e3] transition-colors">
                      {exp.company}
                    </h4>
                    <span className="text-[10px] font-mono text-slate-500 block">
                      {exp.period}
                    </span>
                  </div>
                </div>
                <ArrowRight className={`w-4 h-4 text-slate-500 transition-transform ${activeRole === idx ? "translate-x-1 text-[#0df5e3]" : "group-hover:translate-x-0.5"}`} />
              </button>
            ))}

            {/* QSpiders Extra Training Pill */}
            <div className="glass-panel p-5 border border-[#8b5cf6]/30 bg-[#8b5cf6]/5 mt-4">
              <span className="text-[9px] font-mono text-[#a78bfa] uppercase tracking-wider block mb-1">Professional Education</span>
              <h5 className="font-display font-bold text-xs text-white">QSpiders Training Institute</h5>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                Certified Java Full-Stack Developer (2023). Core Java, J2EE, SQL, Web Tech, and SDLC methodologies.
              </p>
            </div>
          </div>

          {/* Right Side: Role Details & Workflow Trace (Lg: col-span-8) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Active Role Card */}
            <div className="glass-panel p-6 md:p-8 border-white/5 bg-[#0a0f25]/40 flex flex-col gap-5">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/5 pb-5">
                <div>
                  <h3 className="text-xl md:text-2xl font-display font-bold text-white">
                    {expData[activeRole].role}
                  </h3>
                  <div className="flex items-center gap-2 mt-1 text-xs text-[#0df5e3] font-mono">
                    <span className="font-semibold">{expData[activeRole].company}</span>
                    <span className="text-slate-500">|</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {expData[activeRole].location}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                  <Calendar className="w-4 h-4 text-[#8b5cf6]" />
                  {expData[activeRole].period}
                </div>
              </div>

              {/* Sub-projects (for Datamark) or Bullets (for Teleperformance) */}
              <div className="space-y-4">
                {expData[activeRole].subProjects ? (
                  expData[activeRole].subProjects.map((sub, sIdx) => (
                    <div key={sIdx} className="bg-white/5 border border-white/5 rounded-xl p-4">
                      <h4 className="font-display font-bold text-sm text-[#0df5e3] mb-2">{sub.name}</h4>
                      <ul className="space-y-2 text-xs text-slate-300 leading-relaxed list-disc list-inside">
                        {sub.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))
                ) : (
                  <ul className="space-y-3 text-xs text-slate-300 leading-relaxed list-disc list-inside">
                    {expData[activeRole].bullets.map((b, i) => (
                      <li key={i} className="pl-1">{b}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Technologies Badges */}
              <div className="pt-4 border-t border-white/5">
                <span className="text-[10px] font-mono uppercase text-slate-500 block mb-2">Systems & Platforms Handled</span>
                <div className="flex flex-wrap gap-1.5">
                  {expData[activeRole].stack.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-white/5 border border-white/5 text-slate-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Workflow Trace Widget */}
            <div className="glass-panel p-6 border-white/10 bg-[#060818]/60 flex flex-col gap-4">
              <span className="text-[10px] font-mono text-[#8b5cf6] uppercase tracking-widest block">
                SYSTEM PIPELINE GRAPHICS (OPERATIONAL TRACE)
              </span>
              <h4 className="font-display font-bold text-sm text-white">
                {workflows[activeRole].title}
              </h4>
              
              <div className="flex flex-col gap-4 mt-2">
                {workflows[activeRole].processes.map((proc, pIdx) => (
                  <div key={pIdx} className="bg-black/35 rounded-xl p-4 border border-white/5">
                    <h5 className="text-xs font-mono font-bold text-[#0df5e3] mb-3 flex items-center gap-1.5">
                      <GitCompare className="w-3.5 h-3.5" />
                      {proc.name}
                    </h5>
                    
                    {/* Process Steps Connector Flow */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 relative z-10">
                      {proc.steps.map((step, sIdx) => {
                        const isCurrentStep = activeFlowStep === `${activeRole}-${pIdx}-${sIdx}`;
                        return (
                          <div
                            key={step.id}
                            onClick={() => setActiveFlowStep(isCurrentStep ? null : `${activeRole}-${pIdx}-${sIdx}`)}
                            className={`p-3 rounded-lg border transition-all duration-300 cursor-pointer ${
                              isCurrentStep
                                ? "border-[#0df5e3] bg-[#0df5e3]/5 shadow-[0_0_10px_rgba(13,245,227,0.15)]"
                                : "border-white/5 bg-[#0a0f25]/40 hover:border-white/10"
                            }`}
                          >
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-[9px] font-mono text-slate-500">Step 0{step.id}</span>
                              <ShieldCheck className={`w-3.5 h-3.5 transition-colors ${isCurrentStep ? "text-[#0df5e3]" : "text-slate-600"}`} />
                            </div>
                            <h6 className="font-display font-bold text-[11px] text-white">{step.title}</h6>
                            <AnimatePresence>
                              {isCurrentStep && (
                                <motion.p
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  className="text-[10px] text-slate-400 mt-1.5 leading-normal"
                                >
                                  {step.desc}
                                </motion.p>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
