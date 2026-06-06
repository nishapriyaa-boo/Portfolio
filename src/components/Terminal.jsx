"use client";

import { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon, ChevronRight, X, Play } from "lucide-react";
import { resumeData } from "../utils/resumeData";

export default function Terminal() {
  const [history, setHistory] = useState([
    { text: "==========================================================", type: "info" },
    { text: "NISHAPRIYAA PORTFOLIO INTERACTIVE COMMAND SHELL v1.0.0", type: "welcome" },
    { text: "Type 'help' to view available commands.", type: "info" },
    { text: "==========================================================", type: "info" }
  ]);
  const [inputVal, setInputVal] = useState("");
  const terminalEndRef = useRef(null);

  const commands = {
    help: "List all available interactive console commands.",
    whoami: "Print professional profile summary and career goals.",
    skills: "Print specialized skills matrix with proficiency meters.",
    projects: "Show key developer portfolio projects.",
    experience: "Display professional corporate experience timeline.",
    contact: "Get contact details (Phone, Email, GitHub).",
    clear: "Clear the terminal log history."
  };

  const handleCommand = (cmdStr) => {
    const raw = cmdStr.trim().toLowerCase();
    
    // Add command to history
    let newHistory = [...history, { text: `nishapriyaa@portfolio:~$ ${cmdStr}`, type: "command" }];

    if (raw === "") {
      setHistory(newHistory);
      return;
    }

    if (raw === "help") {
      newHistory.push({ text: "Available Commands:", type: "info" });
      Object.entries(commands).forEach(([cmdName, cmdDesc]) => {
        newHistory.push({ text: `  ${cmdName.padEnd(12)} - ${cmdDesc}`, type: "text" });
      });
    } 
    else if (raw === "whoami") {
      newHistory.push({ text: `Role: ${resumeData.profile.title}`, type: "info" });
      newHistory.push({ text: resumeData.profile.summary, type: "text" });
    } 
    else if (raw === "skills") {
      newHistory.push({ text: "Technical Skills Matrix:", type: "info" });
      resumeData.skills.forEach((skill) => {
        const barLength = 10;
        const filled = Math.round((skill.rating / 100) * barLength);
        const barStr = "█".repeat(filled) + "░".repeat(barLength - filled);
        newHistory.push({ 
          text: `  ${skill.name.padEnd(20)} [${barStr}] ${skill.rating}% - ${skill.category}`, 
          type: "text" 
        });
      });
    } 
    else if (raw === "projects") {
      newHistory.push({ text: "Portfolio Projects List:", type: "info" });
      resumeData.projects.forEach((proj) => {
        newHistory.push({ text: `• ${proj.title} [${proj.tech.join(", ")}]`, type: "text" });
        proj.bullets.forEach((b) => {
          newHistory.push({ text: `    - ${b}`, type: "muted" });
        });
      });
    } 
    else if (raw === "experience") {
      newHistory.push({ text: "Professional Experience Timeline:", type: "info" });
      resumeData.experience.forEach((exp) => {
        newHistory.push({ text: `• ${exp.company} - ${exp.role} [${exp.period}]`, type: "text" });
        if (exp.subProjects) {
          exp.subProjects.forEach((sub) => {
            newHistory.push({ text: `    - ${sub.name}`, type: "muted" });
          });
        } else {
          exp.bullets.forEach((b) => {
            newHistory.push({ text: `    - ${b}`, type: "muted" });
          });
        }
      });
    } 
    else if (raw === "contact") {
      newHistory.push({ text: "Contact Information:", type: "info" });
      newHistory.push({ text: `  Phone:  ${resumeData.profile.phone}`, type: "text" });
      newHistory.push({ text: `  Email:  ${resumeData.profile.email}`, type: "text" });
      newHistory.push({ text: `  GitHub: ${resumeData.profile.github}`, type: "text" });
    } 
    else if (raw === "clear") {
      setHistory([]);
      setInputVal("");
      return;
    } 
    else {
      newHistory.push({ text: `Command not found: '${raw}'. Type 'help' for all commands.`, type: "error" });
    }

    setHistory(newHistory);
    setInputVal("");
  };

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  return (
    <section id="terminal" className="relative py-24 bg-[#050716] overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 w-full">
        {/* Header */}
        <div className="mb-10 text-center">
          <span className="text-xs font-mono tracking-widest text-[#8b5cf6] uppercase block mb-2">
            Developer Sandbox
          </span>
          <h2 className="text-3xl font-display font-black text-white">
            Developer <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] to-[#0df5e3]">Console</span>
          </h2>
          <p className="text-[#94a3b8] mt-2 text-xs md:text-sm">
            For advanced developers: query her credentials directly via the interactive shell interface.
          </p>
        </div>

        {/* Terminal Window */}
        <div className="terminal-window rounded-xl border border-white/10 shadow-2xl overflow-hidden min-h-[420px] flex flex-col">
          {/* Title Bar */}
          <div className="bg-white/5 px-4 py-3 border-b border-white/5 flex items-center justify-between">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-rose-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-[11px] font-mono text-[#64748b] flex items-center gap-1.5">
              <TerminalIcon className="w-3.5 h-3.5" />
              bash - guest@nishapriyaa.dev: ~
            </span>
            <div className="w-8" />
          </div>

          {/* Quick Buttons shortcuts */}
          <div className="bg-white/[0.02] px-4 py-2 border-b border-white/5 flex flex-wrap gap-2 text-[10px] font-mono text-slate-400">
            <span>Quick Queries:</span>
            {["whoami", "skills", "projects", "experience", "contact"].map((cmd) => (
              <button
                key={cmd}
                onClick={() => handleCommand(cmd)}
                className="hover:text-[#0df5e3] border border-white/5 hover:border-[#0df5e3]/30 px-2 py-0.5 rounded bg-white/5 transition-all"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* History log display */}
          <div className="p-5 flex-1 overflow-y-auto max-h-[300px] text-xs font-mono text-left space-y-2">
            {history.map((line, i) => (
              <div
                key={i}
                className={
                  line.type === "command" ? "text-white" :
                  line.type === "info" ? "text-[#0df5e3]" :
                  line.type === "welcome" ? "text-[#8b5cf6] font-bold" :
                  line.type === "error" ? "text-rose-400 font-semibold" :
                  line.type === "muted" ? "text-slate-500" : "text-slate-300"
                }
              >
                {line.text}
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Console Input area */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleCommand(inputVal);
            }}
            className="bg-black/50 p-4 border-t border-white/5 flex items-center gap-2"
          >
            <ChevronRight className="w-4 h-4 text-[#0df5e3]" />
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Type command here..."
              className="bg-transparent border-none outline-none text-xs font-mono text-white flex-1 focus:ring-0"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck="false"
            />
            <button
              type="submit"
              className="p-1 rounded bg-[#0df5e3]/10 border border-[#0df5e3]/30 text-[#0df5e3] hover:bg-[#0df5e3]/20 transition-all"
              title="Execute"
            >
              <Play className="w-3 h-3 fill-current" />
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
