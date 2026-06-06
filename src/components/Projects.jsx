"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Database, Landmark, CheckSquare, Search, ShieldCheck, Play, RotateCcw, AlertCircle } from "lucide-react";
import { resumeData } from "../utils/resumeData";

export default function Projects() {
  const [activeTab, setActiveTab] = useState(null); // 'search', 'bank', 'quiz'

  // E-Commerce Search Simulator State
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(1500);
  const [sortBy, setSortBy] = useState("price-asc");
  const [sqlQuery, setSqlQuery] = useState("");
  const [dbStats, setDbStats] = useState({ latency: 0.12, scanType: "Index Scan", indexHit: 100 });

  // Bank Simulator State
  const [balance, setBalance] = useState(1000);
  const [accountType, setAccountType] = useState("SavingsAccount");
  const [amountInput, setAmountInput] = useState("");
  const [bankLogs, setBankLogs] = useState([
    { type: "SYSTEM", text: "Bank initialized. BaseAccount instantiated." },
    { type: "SYSTEM", text: "SavingsAccount inherited BaseAccount fields. Balance set to $1000.00" }
  ]);
  const [activeOop, setActiveOop] = useState("Encapsulation");

  // Quiz State
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAns, setSelectedAns] = useState(null);
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(15);
  const [quizFinished, setQuizFinished] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  // E-Commerce Logic
  useEffect(() => {
    // Generate SQL query dynamically
    let whereClauses = [];
    if (searchQuery.trim()) {
      whereClauses.push(`(name ILIKE '%${searchQuery.trim()}%' OR category ILIKE '%${searchQuery.trim()}%')`);
    }
    if (category !== "All") {
      whereClauses.push(`category = '${category}'`);
    }
    whereClauses.push(`price <= ${maxPrice}`);
    
    let whereStr = whereClauses.join(" AND ");
    let orderByStr = "ORDER BY ";
    if (sortBy === "price-asc") orderByStr += "price ASC";
    else if (sortBy === "price-desc") orderByStr += "price DESC";
    else orderByStr += "rating DESC";

    const query = `SELECT * FROM products${whereStr ? ` WHERE ${whereStr}` : ""} ${orderByStr};`;
    setSqlQuery(query);

    // Simulate database query planner stats
    const isFreeTextSearch = searchQuery.trim().length > 0;
    const hasCategoryIndex = category !== "All";
    
    let latency = 0.08;
    let scanType = "Index Scan (idx_category_price)";
    let indexHit = 100;

    if (isFreeTextSearch) {
      latency = 4.25;
      scanType = "Seq Scan (Full Table Scan)";
      indexHit = 0;
    } else if (hasCategoryIndex) {
      latency = 0.12;
      scanType = "Index Scan (idx_category)";
      indexHit = 100;
    } else {
      latency = 0.85;
      scanType = "Seq Scan (Table Scan)";
      indexHit = 25;
    }

    setDbStats({ latency, scanType, indexHit });
  }, [searchQuery, category, maxPrice, sortBy]);

  const mockProducts = resumeData.simulations.search.products;
  const filteredProducts = mockProducts.filter((product) => {
    const matchesSearch = searchQuery.trim() === "" || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = category === "All" || product.category === category;
    const matchesPrice = product.price <= maxPrice;
    
    return matchesSearch && matchesCategory && matchesPrice;
  }).sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    return b.rating - a.rating;
  });

  // Banking Simulator Logic
  const handleDeposit = () => {
    const amt = parseFloat(amountInput);
    if (isNaN(amt) || amt <= 0) {
      alert("Please enter a valid deposit amount.");
      return;
    }
    setBalance((prev) => prev + amt);
    setBankLogs((prev) => [
      ...prev,
      { type: "DEPOSIT", text: `Deposited $${amt.toFixed(2)}. Transaction logged securely.` }
    ]);
    setActiveOop("Encapsulation");
    setAmountInput("");
  };

  const handleWithdraw = () => {
    const amt = parseFloat(amountInput);
    if (isNaN(amt) || amt <= 0) {
      alert("Please enter a valid withdrawal amount.");
      return;
    }
    if (amt > balance) {
      setBankLogs((prev) => [
        ...prev,
        { type: "REJECTED", text: `Withdrawal of $${amt.toFixed(2)} REJECTED. Insufficient funds.` }
      ]);
      setActiveOop("Encapsulation");
      setAmountInput("");
      return;
    }
    setBalance((prev) => prev - amt);
    setBankLogs((prev) => [
      ...prev,
      { type: "WITHDRAW", text: `Withdrew $${amt.toFixed(2)}. Audit log updated.` }
    ]);
    setActiveOop("Encapsulation");
    setAmountInput("");
  };

  const handleAddInterest = () => {
    const interest = balance * 0.05; // 5% interest
    setBalance((prev) => prev + interest);
    setBankLogs((prev) => [
      ...prev,
      { type: "INTEREST", text: `Savings interest (5%) added: +$${interest.toFixed(2)}. Base interest rule applied.` }
    ]);
    setActiveOop("Inheritance");
  };

  const handleResetBank = () => {
    setBalance(1000);
    setBankLogs([
      { type: "SYSTEM", text: "Bank initialized. BaseAccount instantiated." },
      { type: "SYSTEM", text: "SavingsAccount inherited BaseAccount fields. Balance set to $1000.00" }
    ]);
    setActiveOop("Encapsulation");
  };

  // Quiz Simulator Logic
  const quizQuestions = resumeData.simulations.quiz.questions;

  useEffect(() => {
    let interval = null;
    if (quizStarted && !quizFinished && !showExplanation) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            handleAnswerSubmit(-1); // Timeout as incorrect
            return 15;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [quizStarted, quizFinished, currentQIndex, showExplanation]);

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setCurrentQIndex(0);
    setSelectedAns(null);
    setScore(0);
    setTimer(15);
    setQuizFinished(false);
    setShowExplanation(false);
  };

  const handleAnswerSubmit = (index) => {
    setSelectedAns(index);
    setShowExplanation(true);
    if (index === quizQuestions[currentQIndex].answer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    setShowExplanation(false);
    setSelectedAns(null);
    setTimer(15);
    if (currentQIndex + 1 < quizQuestions.length) {
      setCurrentQIndex((prev) => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  return (
    <section id="projects" className="relative py-24 bg-[#050716] overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        {/* Header */}
        <div className="mb-16 text-center md:text-left">
          <span className="text-xs font-mono tracking-widest text-[#8b5cf6] uppercase block mb-3">
            Portfolio Showcase
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-white">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] to-[#0df5e3]">Creations</span>
          </h2>
          <p className="text-[#94a3b8] mt-3 max-w-xl text-sm md:text-base">
            Detailed coding accomplishments from my resume. Tap the <strong>Play Sandbox</strong> button on any card to run the interactive simulator!
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {resumeData.projects.map((proj) => {
            const getIcon = (type) => {
              if (type === "search") return Database;
              if (type === "bank") return Landmark;
              return CheckSquare;
            };
            const ProjIcon = getIcon(proj.simulationType);
            const isSimulatorActive = activeTab === proj.simulationType;

            return (
              <div 
                key={proj.id}
                className={`glass-panel p-6 flex flex-col justify-between border-white/5 transition-all duration-300 relative ${
                  isSimulatorActive ? "border-[#0df5e3]/50 bg-[#0df5e3]/5" : "bg-[#0a0f25]/30 hover:border-white/10"
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-[#0df5e3]">
                      <ProjIcon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono bg-white/5 px-2 py-1 rounded text-[#94a3b8]">
                      {proj.tech[0]}
                    </span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-white mb-3">{proj.title}</h3>
                  <ul className="space-y-2 text-xs text-[#94a3b8] leading-relaxed mb-6 list-disc list-inside">
                    {proj.bullets.map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>
                </div>
                <button
                  onClick={() => {
                    setActiveTab(isSimulatorActive ? null : proj.simulationType);
                    // Scroll down to the simulator workspace dynamically
                    setTimeout(() => {
                      document.getElementById("simulator-workspace")?.scrollIntoView({ behavior: "smooth" });
                    }, 150);
                  }}
                  className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-xs font-mono tracking-wider uppercase border transition-all duration-300 ${
                    isSimulatorActive 
                      ? "bg-[#0df5e3] border-[#0df5e3] text-[#040610] shadow-[0_0_15px_rgba(13,245,227,0.3)]"
                      : "bg-[#0df5e3]/10 border-[#0df5e3]/30 text-[#0df5e3] hover:bg-[#0df5e3]/20"
                  }`}
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  {isSimulatorActive ? "Close Sandbox" : "Play Sandbox"}
                </button>
              </div>
            );
          })}
        </div>

        {/* Simulator Area */}
        <div id="simulator-workspace" className="relative">
          <AnimatePresence mode="wait">
            {activeTab && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.3 }}
                className="glass-panel border-white/10 bg-[#060818]/80 p-6 md:p-8 rounded-xl relative shadow-2xl overflow-hidden"
              >
                {/* Background decorative glows */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#0df5e3]/5 rounded-full blur-[80px] pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#8b5cf6]/5 rounded-full blur-[80px] pointer-events-none" />

                {/* 1. E-Commerce Search Engine Simulator */}
                {activeTab === "search" && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Sidebar Filters */}
                    <div className="lg:col-span-4 flex flex-col gap-4">
                      <h4 className="text-lg font-display font-bold text-white border-b border-white/5 pb-2">
                        Query Control Panel
                      </h4>
                      <div>
                        <label className="text-[11px] font-mono text-slate-400 block mb-1">Search Keyword</label>
                        <div className="relative">
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="e.g. smart, chair, laptop..."
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#0df5e3] pl-8"
                          />
                          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-3" />
                        </div>
                      </div>
                      <div>
                        <label className="text-[11px] font-mono text-slate-400 block mb-1">Category</label>
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full bg-[#0a0f25] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#0df5e3]"
                        >
                          <option value="All">All Categories</option>
                          <option value="Electronics">Electronics</option>
                          <option value="Home & Kitchen">Home & Kitchen</option>
                          <option value="Accessories">Accessories</option>
                          <option value="Furniture">Furniture</option>
                          <option value="Apparel">Apparel</option>
                        </select>
                      </div>
                      <div>
                        <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                          <span>Max Price</span>
                          <span>${maxPrice}</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="1500"
                          step="50"
                          value={maxPrice}
                          onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                          className="w-full accent-[#0df5e3] bg-white/10 h-1 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-mono text-slate-400 block mb-1">Sort Order</label>
                        <select
                          value={sortBy}
                          onChange={(e) => setSortBy(e.target.value)}
                          className="w-full bg-[#0a0f25] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#0df5e3]"
                        >
                          <option value="price-asc">Price: Low to High</option>
                          <option value="price-desc">Price: High to Low</option>
                          <option value="rating">Rating: High to Low</option>
                        </select>
                      </div>
                    </div>

                    {/* Results & Code display */}
                    <div className="lg:col-span-8 flex flex-col gap-5">
                      <div className="bg-[#03040c] border border-white/5 rounded-xl p-4 font-mono text-xs text-slate-300">
                        <span className="text-[#0df5e3] block mb-1 text-[10px] uppercase tracking-wider font-semibold">Generated SQL Query</span>
                        <div className="text-white bg-black/40 p-2.5 rounded border border-white/5 overflow-x-auto select-all">
                          {sqlQuery}
                        </div>
                        
                        {/* DB stats */}
                        <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-white/5 text-[11px]">
                          <div>
                            <span className="text-slate-500 block">Query Latency</span>
                            <span className="font-bold text-[#0df5e3]">{dbStats.latency} ms</span>
                          </div>
                          <div>
                            <span className="text-slate-500 block">Query Plan Path</span>
                            <span className="font-bold text-white">{dbStats.scanType}</span>
                          </div>
                          <div>
                            <span className="text-slate-500 block">Index Utilization</span>
                            <span className="font-bold text-[#8b5cf6]">{dbStats.indexHit}%</span>
                          </div>
                        </div>
                      </div>

                      {/* Display Products List */}
                      <div>
                        <h5 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5 flex justify-between">
                          <span>Results ({filteredProducts.length})</span>
                          <span>Mock DB Table</span>
                        </h5>
                        <div className="max-h-[180px] overflow-y-auto space-y-2 pr-2">
                          {filteredProducts.length === 0 ? (
                            <div className="text-center py-8 text-xs text-slate-500 font-mono">
                              No records found matching query criteria.
                            </div>
                          ) : (
                            filteredProducts.map((p) => (
                              <div key={p.id} className="flex justify-between items-center bg-white/5 border border-white/5 rounded-lg px-3 py-2 text-xs">
                                <div>
                                  <span className="text-white font-medium">{p.name}</span>
                                  <span className="text-slate-500 ml-2 font-mono text-[10px]">({p.category})</span>
                                </div>
                                <div className="font-mono text-slate-300 flex items-center gap-3">
                                  <span>★ {p.rating}</span>
                                  <span className="text-[#0df5e3] font-bold">${p.price}</span>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. Bank Account Simulator */}
                {activeTab === "bank" && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Bank Dashboard Interface */}
                    <div className="lg:col-span-6 flex flex-col gap-5">
                      <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
                        <h4 className="text-lg font-display font-bold text-white flex items-center gap-2">
                          <Landmark className="w-5 h-5 text-[#8b5cf6]" />
                          Java Banking UI
                        </h4>
                        <button 
                          onClick={handleResetBank}
                          className="p-1 text-slate-400 hover:text-white transition-colors"
                          title="Reset Accounts"
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Account Summary Card */}
                      <div className="bg-gradient-to-br from-[#8b5cf6]/20 to-[#0df5e3]/10 border border-white/10 rounded-xl p-5 relative overflow-hidden">
                        <span className="text-[10px] font-mono text-[#a78bfa] block uppercase tracking-widest">
                          Java Class: SavingsAccount (inherits BaseAccount)
                        </span>
                        <div className="text-3xl font-display font-black text-white mt-3 flex items-baseline gap-1">
                          ${balance.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>
                        <div className="flex justify-between text-xs text-slate-300 mt-4 pt-3 border-t border-white/5">
                          <span>Interest rate: <strong className="text-[#0df5e3]">5.0% / yr</strong></span>
                          <span>Auditing: <strong className="text-emerald-400">Ledger Active</strong></span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col gap-3">
                        <div className="flex gap-2">
                          <input
                            type="number"
                            value={amountInput}
                            onChange={(e) => setAmountInput(e.target.value)}
                            placeholder="Enter amount..."
                            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#8b5cf6] flex-1"
                          />
                          <button
                            onClick={handleDeposit}
                            className="bg-[#8b5cf6] hover:bg-[#a78bfa] text-white px-4 py-2 rounded-lg text-xs font-semibold transition-colors"
                          >
                            Deposit
                          </button>
                          <button
                            onClick={handleWithdraw}
                            className="border border-[#8b5cf6]/30 bg-[#8b5cf6]/10 hover:bg-[#8b5cf6]/20 text-[#a78bfa] px-4 py-2 rounded-lg text-xs font-semibold transition-colors"
                          >
                            Withdraw
                          </button>
                        </div>
                        <button
                          onClick={handleAddInterest}
                          className="w-full py-2.5 rounded-lg border border-dashed border-[#0df5e3]/40 hover:border-[#0df5e3] text-xs font-mono text-[#0df5e3] hover:bg-[#0df5e3]/5 transition-all"
                        >
                          Trigger endOfMonthInterest() [Inherited Method]
                        </button>
                      </div>
                    </div>

                    {/* Console & OOP Inspector */}
                    <div className="lg:col-span-6 flex flex-col gap-4">
                      {/* OOP Principle Inspector */}
                      <div className="bg-[#03040c] border border-white/5 rounded-xl p-4">
                        <span className="text-xs font-mono uppercase tracking-wider text-slate-500 block mb-2">
                          OOP Principle Monitor
                        </span>
                        <div className="flex gap-2 mb-3">
                          {["Encapsulation", "Inheritance"].map((oop) => (
                            <button
                              key={oop}
                              onClick={() => setActiveOop(oop)}
                              className={`px-3 py-1 rounded text-[10px] font-mono border transition-all ${
                                activeOop === oop
                                  ? "bg-[#0df5e3]/20 border-[#0df5e3] text-[#0df5e3]"
                                  : "border-white/5 text-slate-400"
                              }`}
                            >
                              {oop}
                            </button>
                          ))}
                        </div>
                        <div className="text-xs font-sans text-slate-300 leading-relaxed bg-black/30 p-3 rounded border border-white/5">
                          {activeOop === "Encapsulation" ? (
                            <p>
                              <strong className="text-white block mb-1">Encapsulation (Private State Hiding)</strong>
                              The <code className="text-[#a78bfa]">balance</code> field in the Java class is marked <code className="text-[#0df5e3]">private</code>. It cannot be accessed directly by other parts of the program. Reading or writing is strictly encapsulated inside validated getters/setters: <code className="text-slate-400">getBalance()</code>, <code className="text-slate-400">deposit()</code>, and <code className="text-slate-400">withdraw()</code>.
                            </p>
                          ) : (
                            <p>
                              <strong className="text-white block mb-1">Inheritance (SavingsAccount extends BaseAccount)</strong>
                              The <code className="text-[#a78bfa]">SavingsAccount</code> inherits standard transactional properties (balance, deposits, withdrawals) from <code className="text-[#0df5e3]">BaseAccount</code> while extending functionality by defining its own interest accrual algorithm.
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Banking Audit logs */}
                      <div>
                        <span className="text-[11px] font-mono text-slate-500 block mb-1">Automated Audit Log</span>
                        <div className="bg-black/80 rounded-lg p-3 font-mono text-[10px] space-y-1.5 max-h-[140px] overflow-y-auto border border-white/5">
                          {bankLogs.map((log, i) => (
                            <div key={i} className="flex justify-between items-start">
                              <span className={`font-semibold shrink-0 mr-2 ${
                                log.type === "DEPOSIT" ? "text-emerald-400" :
                                log.type === "WITHDRAW" ? "text-[#0df5e3]" :
                                log.type === "REJECTED" ? "text-rose-500" : "text-slate-500"
                              }`}>
                                [{log.type}]
                              </span>
                              <span className="text-slate-300 text-left flex-1">{log.text}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. Online Quiz Application */}
                {activeTab === "quiz" && (
                  <div className="max-w-xl mx-auto flex flex-col items-center">
                    
                    {!quizStarted && !quizFinished && (
                      <div className="text-center py-10 flex flex-col items-center gap-6">
                        <div className="p-4 rounded-full bg-[#0df5e3]/10 border border-[#0df5e3]/30 text-[#0df5e3]">
                          <CheckSquare className="w-8 h-8" />
                        </div>
                        <div>
                          <h4 className="text-2xl font-display font-bold text-white">Interactive MCQ Quiz Sandbox</h4>
                          <p className="text-slate-400 text-xs mt-2 max-w-sm">
                            Created with native JavaScript and DOM manipulation, featuring score tracking and countdown metrics.
                          </p>
                        </div>
                        <button
                          onClick={handleStartQuiz}
                          className="px-6 py-3 bg-[#0df5e3] hover:bg-[#63fffa] text-[#040610] text-xs font-mono font-bold tracking-widest uppercase rounded-xl transition-all"
                        >
                          Start JavaScript Quiz
                        </button>
                      </div>
                    )}

                    {quizStarted && !quizFinished && (
                      <div className="w-full flex flex-col gap-5">
                        {/* Quiz Header Info */}
                        <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
                          <span className="text-[11px] font-mono text-slate-400">
                            Question {currentQIndex + 1} of {quizQuestions.length}
                          </span>
                          <span className={`text-xs font-mono font-semibold px-2 py-1 rounded ${
                            timer <= 5 ? "bg-rose-500/20 text-rose-400 border border-rose-500/30 animate-pulse" : "bg-white/5 text-[#0df5e3]"
                          }`}>
                            Time Left: {timer}s
                          </span>
                        </div>

                        {/* Question Text */}
                        <h4 className="text-lg font-display font-medium text-white leading-relaxed">
                          {quizQuestions[currentQIndex].question}
                        </h4>

                        {/* Options */}
                        <div className="flex flex-col gap-2.5 mt-2">
                          {quizQuestions[currentQIndex].options.map((opt, idx) => {
                            const isSelected = selectedAns === idx;
                            const isCorrectAns = idx === quizQuestions[currentQIndex].answer;
                            
                            let optStyle = "border-white/5 bg-white/5 hover:border-white/10 hover:bg-white/10 text-slate-300";
                            if (showExplanation) {
                              if (isCorrectAns) optStyle = "border-emerald-500/50 bg-emerald-500/10 text-emerald-400";
                              else if (isSelected) optStyle = "border-rose-500/50 bg-rose-500/10 text-rose-400";
                              else optStyle = "border-white/5 bg-white/5 opacity-55 text-slate-500";
                            } else if (isSelected) {
                              optStyle = "border-[#0df5e3] bg-[#0df5e3]/10 text-[#0df5e3]";
                            }

                            return (
                              <button
                                key={idx}
                                disabled={showExplanation}
                                onClick={() => handleAnswerSubmit(idx)}
                                className={`w-full text-left px-4 py-3.5 rounded-xl border text-xs font-medium transition-all flex justify-between items-center ${optStyle}`}
                              >
                                <span>{opt}</span>
                                {showExplanation && isCorrectAns && (
                                  <ShieldCheck className="w-4.5 h-4.5 text-emerald-400 shrink-0 ml-2" />
                                )}
                                {showExplanation && isSelected && !isCorrectAns && (
                                  <AlertCircle className="w-4.5 h-4.5 text-rose-500 shrink-0 ml-2" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Explanation & Next Trigger */}
                        {showExplanation && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            className="bg-[#03040c] border border-white/5 rounded-xl p-4 mt-2"
                          >
                            <span className="text-[10px] font-mono text-slate-500 block uppercase">Explanation</span>
                            <p className="text-slate-300 text-xs mt-1">
                              {quizQuestions[currentQIndex].explanation}
                            </p>
                            <button
                              onClick={handleNextQuestion}
                              className="w-full mt-4 py-2 bg-white/10 hover:bg-white/15 text-white text-xs font-mono rounded-lg transition-colors"
                            >
                              {currentQIndex + 1 === quizQuestions.length ? "Finish Quiz" : "Next Question"}
                            </button>
                          </motion.div>
                        )}
                      </div>
                    )}

                    {quizFinished && (
                      <div className="text-center py-8 flex flex-col items-center gap-6">
                        <div className="p-4 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                          <ShieldCheck className="w-8 h-8" />
                        </div>
                        <div>
                          <h4 className="text-2xl font-display font-bold text-white">Quiz Completed!</h4>
                          <p className="text-slate-400 text-xs mt-2">
                            You scored <strong className="text-emerald-400">{score}</strong> out of <strong className="text-white">{quizQuestions.length}</strong> questions correctly.
                          </p>
                        </div>
                        <div className="flex gap-4">
                          <button
                            onClick={handleStartQuiz}
                            className="px-6 py-2.5 bg-white/10 hover:bg-white/15 text-white text-xs font-mono rounded-xl transition-all"
                          >
                            Play Again
                          </button>
                          <button
                            onClick={() => setActiveTab(null)}
                            className="px-6 py-2.5 bg-[#0df5e3]/10 border border-[#0df5e3]/30 hover:bg-[#0df5e3]/20 text-[#0df5e3] text-xs font-mono rounded-xl transition-all"
                          >
                            Exit Sandbox
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
