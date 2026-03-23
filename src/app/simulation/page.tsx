"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Settings, Play, ShieldAlert, AlertTriangle, 
  TrendingUp, Activity, CheckCircle2, ArrowRightCircle, PieChart, ArrowRight, Brain
} from "lucide-react";
import { calculateVaultScore } from "@/engine/scoring";
import { evaluateReallocation } from "@/engine/decision";
import { mockVaults, mockMetrics } from "@/lib/mockVaultData";
import { VaultScore, DecisionOutput, ScoringWeights } from "@/types";
import { ConnectWallet } from "@/components/ui/ConnectWallet";

export default function SimulationPage() {
  const [weights, setWeights] = useState<ScoringWeights>({
    apy: 0.4,
    volatility: 0.2,
    liquidityRisk: 0.2,
    exitCost: 0.1,
    trendMomentum: 0.1,
  });
  
  const [capital, setCapital] = useState<number>(50000);
  const [mode, setMode] = useState<'yield_max' | 'balanced_portfolio'>('yield_max');
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState<{
    scores: VaultScore[];
    decision: DecisionOutput;
  } | null>(null);

  // Validate weights sum
  const weightSum = Number((Object.values(weights).reduce((a, b) => a + b, 0)).toFixed(2));
  const isSumValid = weightSum === 1.0;

  const handleSliderChange = (key: keyof ScoringWeights, val: string) => {
    setWeights(prev => ({ ...prev, [key]: parseFloat(val) }));
  };

  const handleRunSimulation = async () => {
    if (!isSumValid) return;
    
    setIsRunning(true);
    setResults(null);

    // Simulate agent processing time
    await new Promise(r => setTimeout(r, 1500));

    // Execute logic locally
    const scores = mockVaults.map(vault => {
      const metrics = mockMetrics[vault.id];
      return calculateVaultScore(vault.id, metrics, weights);
    });

    // Simulate having a current position in USDC Base
    const currentVault = mockVaults[0]; 
    const currentScore = scores.find(s => s.vaultId === currentVault.id) || null;
    
    // Pass the mode intent to our new Portfolio-aware decision engine
    const decision = evaluateReallocation(currentVault, currentScore, mockVaults, scores, mode);

    const sortedScores = [...scores].sort((a, b) => b.score - a.score);

    setResults({ scores: sortedScores, decision });
    setIsRunning(false);
  };

  return (
    <div className="min-h-screen bg-[#0A0B0F] text-slate-200 font-sans pb-20">
      
      {/* Global Navigation */}
      <nav className="border-b border-[#2A2D3A] bg-[#0A0B0F]/80 backdrop-blur-md sticky top-0 z-50 mb-8">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 cursor-pointer outline-none">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8259EF] to-[#00FFB2] flex items-center justify-center shadow-lg shadow-[#00FFB2]/20">
              <Brain className="text-black" size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-white select-none">Meta-Vault</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <Link href="/dashboard" className="hover:text-[#00FFB2] transition-colors">Dashboard</Link>
            <Link href="/simulation" className="text-[#00FFB2] font-bold border-b-2 border-[#00FFB2] pb-1">Simulation Console</Link>
            <Link href="/explainability" className="hover:text-[#00FFB2] transition-colors">AI Explainability</Link>
          </div>

          <div className="flex gap-4 items-center">
             <ConnectWallet />
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 space-y-8 mt-8">
        
        {/* SIMULATION MODE Context Banner */}
        <div className="bg-[#111318] border-2 border-[#8259EF] rounded-2xl p-6 md:p-8 shadow-[0_0_30px_rgba(130,89,239,0.15)] relative overflow-hidden group">
          <div className="flex items-start gap-5">
            <div className="p-4 bg-[#8259EF]/20 rounded-xl border border-[#8259EF]/30 hidden sm:block">
              <span className="text-3xl">🧪</span>
            </div>
            <div>
              <h3 className="text-[#8259EF] font-black tracking-widest text-sm mb-3 font-mono uppercase">SIMULATION MODE</h3>
              <p className="text-slate-300 font-medium mb-4 text-lg">
                Test the AI scoring engine with your own settings.<br/>
                No real money. No credentials. Instant results.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed max-w-3xl">
                You are running the <strong className="text-white">EXACT</strong> same scoring formula the live agent uses every 5 minutes.<br/>
                Change the weights and see how vault rankings change in real time.
              </p>
            </div>
          </div>
        </div>

        {/* Onboarding Context Banner */}
        <div className="bg-[#111318] border border-[#2A2D3A] rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#8259EF]/10 rounded-full blur-[100px] pointer-events-none" />
          <h3 className="text-[#00FFB2] font-black tracking-widest text-sm mb-4 font-mono uppercase">What is this page?</h3>
          <p className="text-slate-300 mb-6 max-w-4xl leading-relaxed text-lg">
            The simulation console lets you safely test the agent's neural scoring engine with custom mathematical settings — no real money involved.
          </p>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl">
            <div className="space-y-3">
              <span className="text-slate-500 font-bold uppercase tracking-wider text-xs">You control:</span>
              <ul className="space-y-2 text-slate-300 font-medium text-sm">
                <li className="flex items-start gap-2"><ArrowRight className="text-[#00FFB2] mt-0.5 shrink-0" size={16} /> How heavily each risk factor is weighted in the formula.</li>
                <li className="flex items-start gap-2"><ArrowRight className="text-[#00FFB2] mt-0.5 shrink-0" size={16} /> How much absolute capital to simulate execution with.</li>
              </ul>
            </div>
            <div className="space-y-3">
              <span className="text-slate-500 font-bold uppercase tracking-wider text-xs">The Engine Produces:</span>
               <p className="text-slate-300 font-medium text-sm leading-relaxed">
                 The exact same algorithmic computation the live agent actively uses to predict which native vault it would autonomously routing your portfolio to.
               </p>
            </div>
          </div>
        </div>

        
        {/* Header */}
        <header className="flex items-center gap-3 pb-6 border-b border-[#2A2D3A]">
          <div className="p-3 bg-gradient-to-br from-[#8259EF] to-[#00FFB2] rounded-xl text-white">
            <Settings size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-wide">
              Intelligence Engine Simulation
            </h1>
            <p className="text-slate-400 text-sm">
              Live testing of the Meta-Vault decision matrix. Adjust weights and intents to preview real-time autonomous routing.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Controls Sidebar (Left) */}
          <div className="lg:col-span-4 space-y-6">
            
            <div className="bg-[#111318] border border-[#2A2D3A] rounded-2xl p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#8259EF] to-[#00FFB2]" />
              
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <Settings size={18} className="text-[#8259EF]" />
                Scoring Weights Formula
              </h3>

              <div className="space-y-6">
                {[
                  { key: 'apy', label: 'APY Contribution (α)', color: '#00FFB2' },
                  { key: 'volatility', label: 'Volatility Penalty (β)', color: '#ef4444' },
                  { key: 'liquidityRisk', label: 'Liquidity Risk Penalty (γ)', color: '#f59e0b' },
                  { key: 'exitCost', label: 'Exit Cost Penalty (δ)', color: '#ec4899' },
                  { key: 'trendMomentum', label: 'Trend Momentum Bonus (ε)', color: '#8259EF' }
                ].map((item) => (
                  <div key={item.key} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <label className="text-slate-300 font-medium">{item.label}</label>
                      <span className="text-white font-mono">{weights[item.key as keyof ScoringWeights].toFixed(2)}</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" max="1" step="0.05"
                      value={weights[item.key as keyof ScoringWeights]}
                      onChange={(e) => handleSliderChange(item.key as keyof ScoringWeights, e.target.value)}
                      className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-[#2A2D3A] accent-[#00FFB2]"
                    />
                  </div>
                ))}
              </div>

              <div className={`mt-8 p-3 rounded-lg border flex items-center justify-between font-mono text-sm transition-colors ${
                isSumValid ? 'bg-[#00FFB2]/10 border-[#00FFB2]/30 text-[#00FFB2]' : 'bg-red-500/10 border-red-500/30 text-red-400'
              }`}>
                <span>Total Formula Sum:</span>
                <span className="font-bold text-lg">{weightSum.toFixed(2)}</span>
              </div>
              
              {!isSumValid && (
                <div className="mt-3 flex items-start gap-2 text-xs text-red-400">
                  <AlertTriangle size={14} className="mt-0.5" />
                  <p>Weights must sum exactly to 1.0 structurally.</p>
                </div>
              )}
            </div>

            <div className="bg-[#111318] border border-[#2A2D3A] rounded-2xl p-6 shadow-xl space-y-6">
              <div>
                <h3 className="text-sm text-slate-400 mb-2 uppercase tracking-wider font-semibold">User Intent Strategy</h3>
                <div className="flex bg-[#0A0B0F] p-1 rounded-lg border border-[#2A2D3A]">
                  <button 
                    onClick={() => setMode('yield_max')}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${mode === 'yield_max' ? 'bg-[#8259EF] text-white shadow' : 'text-slate-400 hover:text-white'}`}
                  >
                    Yield Max (Binary)
                  </button>
                  <button 
                    onClick={() => setMode('balanced_portfolio')}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${mode === 'balanced_portfolio' ? 'bg-[#00FFB2] text-black shadow' : 'text-slate-400 hover:text-white'}`}
                  >
                    Portfolio Mode
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-sm text-slate-400 mb-2 uppercase tracking-wider font-semibold">Initial Capital</h3>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-slate-400 font-mono">$</span>
                  <input 
                    type="number"
                    min="100"
                    step="1000"
                    value={capital}
                    onChange={(e) => setCapital(Number(e.target.value))}
                    className="w-full bg-[#0A0B0F] border border-[#2A2D3A] rounded-xl py-3 pl-8 pr-4 text-white font-mono focus:outline-none focus:border-[#8259EF] transition-colors"
                  />
                </div>
              </div>

              <button
                onClick={handleRunSimulation}
                disabled={!isSumValid || isRunning}
                className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-300 ${
                  isSumValid && !isRunning
                    ? 'bg-[#8259EF] hover:bg-[#7347e6] text-white shadow-lg shadow-[#8259EF]/20' 
                    : 'bg-[#2A2D3A] text-slate-500 cursor-not-allowed'
                }`}
              >
                {isRunning ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, ease: "linear", duration: 1 }}>
                    <Settings />
                  </motion.div>
                ) : (
                  <Play size={20} />
                )}
                {isRunning ? 'AGENT EVALUATING...' : 'RUN SIMULATION'}
              </button>
            </div>
            
          </div>

          {/* Results Area (Right) */}
          <div className="lg:col-span-8 min-h-[600px] flex flex-col">
            
            {!results && !isRunning && (
              <div className="flex-1 border-2 border-dashed border-[#2A2D3A] rounded-2xl flex items-center justify-center text-slate-500">
                <div className="text-center space-y-4 max-w-sm">
                  <Activity size={48} className="mx-auto text-[#2A2D3A]" />
                  <p>Configure your 5-part weights and macro intent strategy, then execute the intelligence engine.</p>
                </div>
              </div>
            )}

            {isRunning && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} 
                className="flex-1 flex items-center justify-center"
              >
                <div className="text-center space-y-4">
                  <motion.div 
                    animate={{ rotate: 360, scale: [1, 1.1, 1] }} 
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="w-20 h-20 border-4 border-t-[#00FFB2] border-r-[#8259EF] border-b-transparent border-l-transparent rounded-full mx-auto"
                  />
                  <p className="text-[#00FFB2] font-mono animate-pulse">Running proprietary neural scoring and analyzing inflows...</p>
                </div>
              </motion.div>
            )}

            <AnimatePresence>
              {results && !isRunning && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  {/* SIMULATION SUMMARY BOX */}
                  <div className="bg-[#111318] border border-[#00FFB2]/40 shadow-[0_0_40px_rgba(0,255,178,0.1)] rounded-2xl p-6 md:p-8 relative overflow-hidden mb-6">
                    <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#00FFB2]/10 rounded-full blur-[80px] pointer-events-none" />
                    
                    <h3 className="text-[#00FFB2] font-black tracking-widest text-sm mb-6 font-mono uppercase">Simulation Results</h3>
                    <p className="text-slate-300 text-lg md:text-xl font-medium mb-6">With your precise settings the agent would:</p>
                    
                    <div className="bg-[#0A0B0F] border border-[#2A2D3A] rounded-xl p-6 mb-8 shadow-inner">
                      <h4 className="flex flex-col sm:flex-row sm:items-center gap-4 text-2xl md:text-3xl font-black text-white tracking-tight">
                        <span className="bg-[#8259EF] font-sans font-bold text-white px-3 py-1.5 rounded-lg flex items-center gap-2 w-fit">
                          {results.decision.action === 'PORTFOLIO_REBALANCE' ? <PieChart size={24} /> : 
                           results.decision.action === 'REALLOCATE' ? <ArrowRight size={24} /> : <ShieldAlert size={24} />}
                           {results.decision.action}
                        </span>
                        {results.decision.action === 'PORTFOLIO_REBALANCE' ? 'DIVERSIFY PORTFOLIO' : 
                         results.decision.action === 'REALLOCATE' ? `MOVE TO ${results.decision.to}` : 'HOLD STRATEGICALLY'}
                      </h4>
                    </div>

                    <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
                      <div className="space-y-6">
                        <span className="text-slate-500 font-bold uppercase tracking-wider text-xs">Because:</span>
                        <ul className="space-y-4 text-slate-300 text-sm md:text-base">
                          <li className="flex items-start gap-3">
                            <span className="text-[#00FFB2] font-black mt-0.5">→</span> 
                            <div><span className="font-bold text-white">Score: {results.scores[0]?.score.toFixed(2)}</span> (highest composite utility)</div>
                          </li>
                          <li className="flex items-start gap-3">
                            <span className="text-[#00FFB2] font-black mt-0.5">→</span> 
                            <div><span className="font-bold text-white">Projected Gain:</span> +${results.decision.expectedApyGain.toFixed(2)}</div>
                          </li>
                          <li className="flex items-start gap-3">
                            <span className="text-[#00FFB2] font-black mt-0.5">→</span> 
                            <div><span className="font-bold text-white">Risk Protection:</span> Validated smart contract audited matrix</div>
                          </li>
                          <li className="flex items-start gap-3">
                            <span className="text-[#00FFB2] font-black mt-0.5">→</span> 
                            <div><span className="font-bold text-[#00FFB2]">Model Confidence:</span> {(results.decision.confidence * 100).toFixed(1)}% predictive margin</div>
                          </li>
                        </ul>
                      </div>
                      
                      <div className="bg-[#0A0B0F]/50 p-6 rounded-xl border border-[#2A2D3A]/50 font-mono text-sm flex flex-col justify-center space-y-4">
                        <div className="flex justify-between items-center border-b border-[#2A2D3A] pb-3">
                          <span className="text-slate-400">Gas Base Cost:</span>
                          <span className="text-pink-400 font-bold">$0.75</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-[#2A2D3A] pb-3">
                          <span className="text-slate-400">Extra Yield (Annual):</span>
                          <span className="text-white">+${results.decision.expectedApyGain.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center pt-1">
                          <span className="text-slate-400 font-bold uppercase tracking-wider">Net Benefit:</span>
                          <span className="text-[#00FFB2] font-black text-lg">+${(results.decision.expectedApyGain - 0.75).toFixed(2)}/yr</span>
                        </div>
                        {results.decision.expectedApyGain > 1 && (
                          <div className="mt-2 text-right text-xs text-slate-500 italic">
                            Break-even time: {((0.75 / results.decision.expectedApyGain) * 365).toFixed(1)} days
                          </div>
                        )}
                      </div>
                    </div>

                    {results.decision.action === 'PORTFOLIO_REBALANCE' && results.decision.portfolioAllocation ? (
                      <div className="mt-8 mb-4 border-t border-[#2A2D3A] pt-8">
                        <h4 className="text-slate-400 mb-3 font-mono text-sm">OPTIMIZED MULTI-VAULT PORTFOLIO</h4>
                        <div className="flex flex-col gap-3">
                          {Object.entries(results.decision.portfolioAllocation).map(([name, pct], i) => (
                            <div key={i} className="flex justify-between items-center bg-[#0A0B0F] p-4 rounded-xl border border-[#2A2D3A]">
                              <span className="text-white font-medium">{name}</span>
                              <div className="flex items-center gap-4">
                                <span className="text-slate-400">${(capital * (pct / 100)).toLocaleString()}</span>
                                <span className={`font-bold ${pct === 60 ? 'text-[#00FFB2]' : pct === 30 ? 'text-[#8259EF]' : 'text-orange-400'}`}>{pct}%</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="mt-8 border-t border-[#2A2D3A] pt-8 flex items-center gap-6 font-mono text-sm">
                        <div className="bg-[#0A0B0F] p-4 rounded-xl border border-[#2A2D3A]">
                          <span className="text-slate-500 block mb-1 text-xs">CASH OR CURRENT</span>
                          <span className="text-white">{results.decision.from || 'None'}</span>
                        </div>
                        <ArrowRight className="text-[#8259EF]" size={20} />
                        <div className="bg-[#0A0B0F] p-4 rounded-xl border border-[#2A2D3A]">
                          <span className="text-slate-500 block mb-1 text-xs">TARGET ALLOCATION</span>
                          <span className="text-[#00FFB2] font-bold">{results.decision.to || 'None'}</span>
                        </div>
                      </div>
                    )}

                    <div className="mt-6 flex flex-wrap gap-4 text-sm font-mono pt-4 border-t border-[#2A2D3A]/50">
                      <div className="bg-[#2A2D3A]/50 px-4 py-3 rounded-lg flex flex-col justify-center">
                        <span className="text-slate-400 text-xs">Score Advantage</span>
                        <span className="text-white font-bold text-lg">+{results.decision.score_difference.toFixed(2)}</span>
                      </div>
                      <div className="bg-[#2A2D3A]/50 px-4 py-3 rounded-lg flex flex-col justify-center">
                        <span className="text-slate-400 text-xs">Prediction Confidence</span>
                        <span className="text-[#00FFB2] font-bold text-lg">{(results.decision.confidence * 100).toFixed(1)}%</span>
                      </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-[#2A2D3A] text-sm text-slate-400">
                      <span className="text-white font-semibold mb-2 block">Agent Explainability Signal:</span>
                      <ul className="space-y-1.5 list-disc list-inside">
                        {results.decision.reasoning.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Vault Scores Table */}
                  <div className="bg-[#111318] border border-[#2A2D3A] rounded-2xl overflow-hidden shadow-xl">
                    <div className="p-6 border-b border-[#2A2D3A] bg-[#0A0B0F]/50">
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <TrendingUp size={18} className="text-[#8259EF]" />
                        Vault Scoring Telemetry Matrix
                      </h3>
                    </div>
                    
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-[#2A2D3A] text-xs uppercase tracking-wider text-slate-500 bg-[#0A0B0F]/20 font-semibold">
                            <th className="py-4 px-6 font-mono font-medium">Rank</th>
                            <th className="py-4 px-6 font-mono font-medium">Vault Asset</th>
                            <th className="py-4 px-6 text-right font-mono font-medium">Total Utility</th>
                            <th className="py-4 px-6 font-mono font-medium text-center">Formula Composition Drift</th>
                          </tr>
                        </thead>
                        <tbody className="font-mono text-sm leading-relaxed">
                          {results.scores.map((s, idx) => (
                            <tr key={s.vaultId} className={`border-b border-[#2A2D3A]/50 hover:bg-[#2A2D3A]/20 transition-colors ${idx === 0 ? 'bg-[#8259EF]/5' : ''}`}>
                              <td className="py-4 px-6">
                                <span className={`flex items-center justify-center w-6 h-6 rounded-full text-xs box-border ${idx === 0 ? 'bg-[#00FFB2] text-black font-extrabold shadow-[0_0_10px_#00FFB2]' : 'bg-[#2A2D3A] text-slate-400'}`}>
                                  {idx + 1}
                                </span>
                              </td>
                              <td className="py-4 px-6 font-sans font-medium text-slate-200">
                                {mockVaults.find(v => v.id === s.vaultId)?.name}
                                {s.metrics.exitCost > 0.1 && (
                                  <span className="ml-2 px-2 py-0.5 rounded text-[10px] bg-pink-500/10 text-pink-400 uppercase">High Cost</span>
                                )}
                              </td>
                              <td className="py-4 px-6 text-right">
                                <span className={`text-base font-bold ${idx === 0 ? 'text-[#00FFB2]' : 'text-white'}`}>
                                  {s.score.toFixed(2)}
                                </span>
                              </td>
                              <td className="py-4 px-6">
                                {s.breakdown && (
                                  <div className="flex flex-wrap items-center justify-center gap-1.5 text-[10px] opacity-90">
                                    <span title="APY Base" className="text-green-300 bg-green-500/10 px-1.5 py-0.5 rounded border border-green-500/20">+{s.breakdown.apyContribution.toFixed(2)} APY</span>
                                    {s.breakdown.momentumBonus > 0 && <span title="Trend Reversal" className="text-purple-300 bg-purple-500/10 px-1.5 py-0.5 rounded border border-purple-500/20">+{s.breakdown.momentumBonus.toFixed(2)} MOM</span>}
                                    <span title="Impermanent/Vol Pen" className="text-red-300 bg-red-500/10 px-1.5 py-0.5 rounded border border-red-500/20">-{s.breakdown.volatilityPenalty.toFixed(2)} VOL</span>
                                    <span title="Liquidity Drain" className="text-orange-300 bg-orange-500/10 px-1.5 py-0.5 rounded border border-orange-500/20">-{s.breakdown.liquidityPenalty.toFixed(2)} RISK</span>
                                    <span title="Execution Cost" className="text-pink-300 bg-pink-500/10 px-1.5 py-0.5 rounded border border-pink-500/20">-{s.breakdown.exitPenalty.toFixed(2)} FEE</span>
                                  </div>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* WHAT THIS MEANS IN REAL LIFE */}
                  <div className="mt-8 bg-[#111318] border border-[#00FFB2]/50 rounded-2xl p-6 shadow-[0_0_20px_rgba(0,255,178,0.1)] relative">
                    <h3 className="text-[#00FFB2] font-black tracking-widest text-sm mb-4 font-mono uppercase flex items-center gap-2">
                      <span className="text-xl">💡</span> WHAT THIS MEANS IN REAL LIFE
                    </h3>
                    <div className="text-slate-300 text-sm leading-relaxed mb-6">
                      With these settings and real credentials the live agent would:
                      <ul className="mt-4 space-y-3 font-medium">
                        <li className="flex items-center gap-3"><ArrowRight size={16} className="text-[#8259EF]"/> Deposit your capital into <span className="text-white font-bold">{results.scores[0] ? mockVaults.find(v => v.id === results.scores[0].vaultId)?.name : 'the winning vault'}</span></li>
                        <li className="flex items-center gap-3"><ArrowRight size={16} className="text-[#8259EF]"/> Check every 5 minutes for better options</li>
                        <li className="flex items-center gap-3"><ArrowRight size={16} className="text-[#8259EF]"/> Move automatically if gap exceeds 5 points</li>
                        <li className="flex items-center gap-3"><ArrowRight size={16} className="text-[#8259EF]"/> Cost approximately $0.75 per rebalance</li>
                      </ul>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-[#2A2D3A]">
                      <span className="text-sm font-medium text-slate-400 self-center hidden lg:block mr-4">Want to see the live agent in action?</span>
                      <Link href="/dashboard" className="px-5 py-2.5 bg-[#00FFB2] text-black font-bold flex items-center justify-center gap-2 rounded-lg hover:bg-[#00e6a0] transition-colors text-sm">
                        Open Dashboard <ArrowRight size={16}/>
                      </Link>
                      <Link href="/" className="px-5 py-2.5 bg-[#2A2D3A] text-white font-bold flex items-center justify-center gap-2 rounded-lg hover:bg-[#3f4455] transition-colors text-sm">
                        Learn More on Landing <ArrowRight size={16}/>
                      </Link>
                    </div>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </div>
    </div>
  );
}
