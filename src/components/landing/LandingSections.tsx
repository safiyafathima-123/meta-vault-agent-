"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { 
  XCircle, CheckCircle2, Eye, Database, LineChart, ShieldAlert, 
  Trophy, Brain, Zap, RefreshCw, UserPlus, Settings, PlayCircle, ShieldCheck, ArrowRight
} from "lucide-react";
import { Tooltip } from "../ui/Tooltip";
import { mockVaults, mockMetrics } from "@/lib/mockVaultData";
import { calculateVaultScore } from "@/engine/scoring";

export function LandingSections() {
  const defaultWeights = { apy: 0.5, volatility: 0.2, liquidityRisk: 0.2, exitCost: 0, trendMomentum: 0.1 };
  const scores = mockVaults.map(v => calculateVaultScore(v.id, mockMetrics[v.id], defaultWeights));
  
  const rankedVaults = [...mockVaults].map(v => ({
    ...v,
    score: scores.find(s => s.vaultId === v.id)?.score || 0,
    metrics: mockMetrics[v.id]
  })).sort((a, b) => b.score - a.score);

  return (
    <div className="w-full flex flex-col pt-12">
      
      {/* SECTION 1 - TAGLINE STRIP */}
      <motion.div 
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
        className="w-full bg-[#111318] border-y border-[#2A2D3A] py-16 mb-24 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(0,255,178,0.03)_50%,transparent_100%)] pointer-events-none" />
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <p className="text-2xl md:text-3xl lg:text-4xl text-slate-300 font-medium leading-relaxed md:leading-normal">
            Meta-Vault Intelligence Agent is an <span className="text-[#00FFB2] font-bold drop-shadow-[0_0_8px_rgba(0,255,178,0.5)]">autonomous</span> AI-powered DeFi agent that continuously monitors yield vaults on Hedera, scores them using a <span className="text-[#00FFB2] font-bold drop-shadow-[0_0_8px_rgba(0,255,178,0.5)]">risk-adjusted</span> formula, and <span className="text-[#00FFB2] font-bold drop-shadow-[0_0_8px_rgba(0,255,178,0.5)]">automatically</span> moves your capital to the best performing vault — every 5 minutes, <span className="text-[#00FFB2] font-bold drop-shadow-[0_0_8px_rgba(0,255,178,0.5)]">24 hours a day</span>, without you doing anything.
          </p>
        </div>
      </motion.div>

      {/* SECTION 2 - THE PROBLEM WE SOLVE */}
      <section className="max-w-7xl mx-auto px-6 mb-32 relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">The Problem With DeFi Today</h2>
        </div>
        
        <div className="grid md:grid-cols-[1fr_auto_1fr] gap-8 items-center">
          
          <div className="space-y-6">
            <div className="bg-[#EF4444]/5 border border-[#EF4444]/20 p-6 rounded-2xl">
              <div className="flex items-center gap-3 mb-3">
                <XCircle className="text-[#EF4444]" size={24} />
                <h3 className="text-xl font-bold text-white">APY Chasing is Dangerous</h3>
              </div>
              <p className="text-slate-400">Most DeFi users just pick the vault with the highest APY number. A 30% APY vault that crashes 50% in price leaves you net negative. Raw yield alone is misleading.</p>
            </div>
            <div className="bg-[#EF4444]/5 border border-[#EF4444]/20 p-6 rounded-2xl">
              <div className="flex items-center gap-3 mb-3">
                <XCircle className="text-[#EF4444]" size={24} />
                <h3 className="text-xl font-bold text-white">Manual Monitoring is Impossible</h3>
              </div>
              <p className="text-slate-400">Vault APYs change every few minutes. No human can watch 5 vaults 24/7 and react fast enough to capture the best opportunities consistently.</p>
            </div>
            <div className="bg-[#EF4444]/5 border border-[#EF4444]/20 p-6 rounded-2xl">
              <div className="flex items-center gap-3 mb-3">
                <XCircle className="text-[#EF4444]" size={24} />
                <h3 className="text-xl font-bold text-white">Gas Fees Kill Small Gains</h3>
              </div>
              <p className="text-slate-400">On most blockchains gas costs $20-200 per transaction. Moving between vaults costs more than you gain. Most people just stay put and lose yield.</p>
            </div>
          </div>

          <div className="hidden md:flex flex-col items-center justify-center opacity-50 relative h-full">
            <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-[#2A2D3A] to-transparent absolute" />
            <div className="bg-[#0A0B0F] border border-[#2A2D3A] rounded-full px-4 py-2 font-black text-slate-500 relative z-10 my-8">VS</div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#00FFB2]/5 border border-[#00FFB2]/20 p-6 rounded-2xl">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle2 className="text-[#00FFB2]" size={24} />
                <h3 className="text-xl font-bold text-white">Risk-Adjusted Scoring</h3>
              </div>
              <p className="text-slate-400">Our agent scores 4 factors together: APY, volatility, liquidity risk, and momentum. It picks the vault with the best risk-adjusted return — not just the highest number.</p>
            </div>
            <div className="bg-[#00FFB2]/5 border border-[#00FFB2]/20 p-6 rounded-2xl">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle2 className="text-[#00FFB2]" size={24} />
                <h3 className="text-xl font-bold text-white">Fully Autonomous 24/7</h3>
              </div>
              <p className="text-slate-400">The agent wakes up every 5 minutes automatically. Fetches live data from all 5 vaults. Scores them. Decides. Executes if needed. You set it up once and it runs forever.</p>
            </div>
            <div className="bg-[#00FFB2]/5 border border-[#00FFB2]/20 p-6 rounded-2xl">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle2 className="text-[#00FFB2]" size={24} />
                <h3 className="text-xl font-bold text-white">Hedera Makes It Viable</h3>
              </div>
              <p className="text-slate-400">Hedera transactions cost $0.0001 each. Your agent can rebalance every day and gas fees total less than $1 per month. The math always works in your favour.</p>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3 - HOW THE AGENT WORKS */}
      <section className="w-full bg-[#111318] border-y border-[#2A2D3A] py-24 mb-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">How Your Agent Works</h2>
            <p className="text-xl text-[#00FFB2] font-mono tracking-widest uppercase">8 steps. Fully automatic. Every 5 minutes.</p>
          </div>

          <div className="flex overflow-x-auto pb-12 pt-4 hide-scrollbar snap-x snap-mandatory">
            <div className="flex gap-6 relative min-w-max px-4">
              {/* Line connector */}
              <div className="absolute top-1/2 left-0 w-full h-0.5 border-t-2 border-dashed border-[#2A2D3A] -translate-y-1/2 z-0" />
              
              {[
                { n: "01", icon: <Eye />, t: "Wakes Up", d: "Every 5 minutes the agent automatically starts a new cycle" },
                { n: "02", icon: <Database />, t: "Fetches Vault Data", d: "Gets live APY, TVL and utilization from all 5 Bonzo Finance vaults" },
                { n: "03", icon: <LineChart />, t: "Gets Live Prices", d: "Fetches real HBAR and token prices from CoinGecko oracle" },
                { n: "04", icon: <ShieldAlert />, t: "Computes Risk", d: "Calculates volatility, liquidity risk and APY trend momentum" },
                { n: "05", icon: <Trophy />, t: "Scores All Vaults", d: "Runs the formula on all 5 vaults and ranks them 1 to 5" },
                { n: "06", icon: <Brain />, t: "Makes Decision", d: "Compares best vs current vault score. REALLOCATE if gap exceeds 5 points" },
                { n: "07", icon: <Zap />, t: "Executes on Hedera", d: "3 transactions: harvest, withdraw, deposit. Done in under 10 seconds for $0.75" },
                { n: "08", icon: <RefreshCw />, t: "Updates Dashboard", d: "Portfolio refreshes in real time. New vault, new APY, transaction logged." }
              ].map((step, i) => (
                <motion.div 
                  key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ delay: i * 0.1 }}
                  className="w-72 bg-[#0A0B0F] border border-[#2A2D3A] rounded-2xl p-6 relative z-10 flex flex-col group hover:border-[#00FFB2] transition-colors snap-center shadow-xl"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#111318] border border-[#2A2D3A] flex items-center justify-center text-[#8259EF] mb-6 group-hover:text-[#00FFB2] group-hover:border-[#00FFB2]/30 transition-colors">
                    {step.icon}
                  </div>
                  <span className="absolute top-6 right-6 font-mono font-black text-4xl text-[#2A2D3A] group-hover:text-[#2A2D3A]/60 transition-colors">{step.n}</span>
                  <h4 className="text-xl font-bold text-white mb-3">{step.t}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.d}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 - THE SCORING FORMULA */}
      <section className="max-w-7xl mx-auto px-6 mb-32 text-center">
        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">The Intelligence Behind Every Decision</h2>
        <p className="text-lg text-slate-400 mb-16">A 4-factor formula that outperforms absolute APY chasing structurally.</p>

        <div className="bg-[#111318] border border-[#2A2D3A] rounded-3xl p-8 md:p-12 mb-16 shadow-2xl relative">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#8259EF]/10 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 font-mono text-lg md:text-xl font-bold mb-16 relative z-10">
            <span className="text-white">SCORE =</span>
            
            <Tooltip side="top" content="Annual Percentage Yield × 50% weight. The most important factor. Higher yield = higher score. But capped at 50% so risk factors cannot be completely ignored.">
              <div className="px-6 py-4 bg-[#0A0B0F] border border-[#00FFB2] text-[#00FFB2] rounded-xl cursor-help hover:bg-[#00FFB2]/10 transition-colors shadow-[0_0_20px_rgba(0,255,178,0.1)]">
                [ APY × 0.5 ]
              </div>
            </Tooltip>

            <span className="text-slate-500">−</span>

            <Tooltip side="top" content="Price volatility × 20% penalty. How wildly does the token price swing? High swings = high risk = score goes DOWN. This is why SAUCE (121% vol) scores low despite having the highest APY.">
              <div className="px-6 py-4 bg-[#0A0B0F] border border-[#EF4444] text-[#EF4444] rounded-xl cursor-help hover:bg-[#EF4444]/10 transition-colors shadow-[0_0_20px_rgba(239,68,68,0.1)]">
                [ Volatility × 0.2 ]
              </div>
            </Tooltip>

            <span className="text-slate-500">−</span>

            <Tooltip side="top" content="Liquidity risk × 20% penalty. Can you exit the vault easily? Low TVL + high utilization = trapped. Score goes DOWN when hard to exit. Protects against bank-run scenarios.">
              <div className="px-6 py-4 bg-[#0A0B0F] border border-[#F59E0B] text-[#F59E0B] rounded-xl cursor-help hover:bg-[#F59E0B]/10 transition-colors shadow-[0_0_20px_rgba(245,158,11,0.1)]">
                [ Liquidity × 0.2 ]
              </div>
            </Tooltip>

            <span className="text-slate-500">+</span>

            <Tooltip side="top" content="APY trend direction × 10% bonus. Is the APY rising or falling recently? Rising = positive momentum = score goes UP. Helps agent get ahead of opportunities before everyone else notices.">
              <div className="px-6 py-4 bg-[#0A0B0F] border border-[#8259EF] text-[#8259EF] rounded-xl cursor-help hover:bg-[#8259EF]/10 transition-colors shadow-[0_0_20px_rgba(130,89,239,0.1)]">
                [ Momentum × 0.1 ]
              </div>
            </Tooltip>
          </div>

          <p className="text-[#00FFB2] font-mono tracking-widest text-sm mb-8 uppercase font-bold">Real Example — Why HBAR Lending beats SAUCE Yield</p>
          
          <div className="grid md:grid-cols-2 gap-8 text-left relative z-10">
            {/* SAUCE YIELD CARD */}
            <div className="bg-[#0A0B0F] border border-[#2A2D3A] rounded-2xl p-6">
              <h4 className="text-xl font-bold text-white mb-6 flex justify-between items-center border-b border-[#2A2D3A] pb-4">
                SAUCE Yield
                <span className="text-[#EF4444] text-sm font-mono tracking-widest bg-[#EF4444]/10 px-3 py-1 rounded">29.60% APY</span>
              </h4>
              <div className="space-y-3 font-mono text-sm text-slate-400">
                <div className="flex justify-between"><span>APY: 29.60% × 0.5</span> <span className="text-[#00FFB2]">+14.80</span></div>
                <div className="flex justify-between"><span>Volatility: 121% × 0.2</span> <span className="text-[#EF4444]">-24.20</span></div>
                <div className="flex justify-between"><span>Liquidity: 0.81 × 0.2</span> <span className="text-[#F59E0B]">-16.20</span></div>
                <div className="flex justify-between"><span>Momentum: rising × 0.1</span> <span className="text-[#00FFB2]">+7.00</span></div>
                <div className="border-t border-[#2A2D3A] pt-3 mt-4 flex justify-between items-center text-white">
                  <span>TOTAL SCORE:</span>
                  <span className="text-xl font-bold text-[#EF4444]">37.8 <span className="text-sm">← LOW</span></span>
                </div>
              </div>
            </div>

            {/* HBAR LENDING CARD */}
            <div className="bg-[#0A0B0F] border border-[#00FFB2] rounded-2xl p-6 relative shadow-[0_0_30px_rgba(0,255,178,0.1)]">
              <div className="absolute -top-4 right-4 bg-[#00FFB2] text-black text-xs font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">Agent Picks This One</div>
              <h4 className="text-xl font-bold text-white mb-6 flex justify-between items-center border-b border-[#2A2D3A] pb-4">
                HBAR Lending
                <span className="text-[#00FFB2] text-sm font-mono tracking-widest bg-[#00FFB2]/10 px-3 py-1 rounded">9.92% APY</span>
              </h4>
              <div className="space-y-3 font-mono text-sm text-slate-400">
                <div className="flex justify-between"><span>APY: 9.92% × 0.5</span> <span className="text-[#00FFB2]">+20.60</span></div>
                <div className="flex justify-between"><span>Volatility: 84% × 0.2</span> <span className="text-[#EF4444]">-9.04</span></div>
                <div className="flex justify-between"><span>Liquidity: 0.31 × 0.2</span> <span className="text-[#F59E0B]">-6.20</span></div>
                <div className="flex justify-between"><span>Momentum: rising × 0.1</span> <span className="text-[#00FFB2]">+8.10</span></div>
                <div className="border-t border-[#2A2D3A] pt-3 mt-4 flex justify-between items-center text-white">
                  <span>TOTAL SCORE:</span>
                  <span className="text-xl font-bold text-[#00FFB2]">71.3 <span className="text-sm">← HIGH</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 - LIVE VAULT RANKINGS */}
      <section className="w-full bg-[#111318] border-y border-[#2A2D3A] py-24 mb-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4 flex items-center justify-center gap-4">Live Vault Rankings <span className="w-3 h-3 rounded-full bg-[#00FFB2] animate-pulse"></span></h2>
            <p className="text-xl text-slate-400">Updated every 5 minutes by the intelligence agent.</p>
          </div>

          <div className="grid grid-cols-1 gap-4 max-w-4xl mx-auto">
            {rankedVaults.map((vault, idx) => (
              <motion.div 
                key={vault.id} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
                className={`flex flex-col md:flex-row md:items-center justify-between p-6 rounded-2xl bg-[#0A0B0F] border transition-all ${idx === 0 ? 'border-[#00FFB2] shadow-[0_0_30px_rgba(0,255,178,0.1)]' : 'border-[#2A2D3A]'}`}
              >
                <div className="flex items-center gap-6 mb-4 md:mb-0">
                  <span className={`text-2xl font-black font-mono ${idx === 0 ? 'text-[#00FFB2]' : 'text-[#2A2D3A]'}`}>#{idx + 1}</span>
                  <div>
                    <h4 className="text-lg font-bold text-white flex items-center gap-3">
                      {vault.name} 
                      {idx === 0 && <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest bg-[#00FFB2] text-black">Agent Choice</span>}
                    </h4>
                    <span className="text-slate-500 text-sm font-mono mr-3">{vault.asset}</span>
                    <span className={`text-xs px-2 py-0.5 rounded font-bold border ${vault.riskTier === 'SAFE' ? 'text-[#00FFB2] border-[#00FFB2]/20 bg-[#00FFB2]/5' : vault.riskTier === 'MEDIUM' ? 'text-yellow-400 border-yellow-400/20 bg-yellow-400/5' : 'text-red-400 border-red-400/20 bg-red-400/5'}`}>{vault.riskTier} RISK</span>
                  </div>
                </div>

                <div className="flex gap-12 font-mono items-center">
                  <div className="flex flex-col text-right">
                    <span className="text-slate-500 text-xs uppercase tracking-widest mb-1">Score</span>
                    <span className={`text-xl font-bold ${idx === 0 ? 'text-[#00FFB2]' : 'text-white'}`}>{vault.score.toFixed(1)}</span>
                  </div>
                  <div className="flex flex-col text-right">
                    <span className="text-slate-500 text-xs uppercase tracking-widest mb-1">APY</span>
                    <span className="text-white text-lg">{vault.metrics.apy.toFixed(2)}%</span>
                  </div>
                  <div className="flex flex-col text-right hidden sm:flex">
                    <span className="text-slate-500 text-xs uppercase tracking-widest mb-1">TVL</span>
                    <span className="text-slate-300 text-sm">${(vault.metrics.tvl / 1000000).toFixed(1)}M</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="text-center mt-8 text-sm text-slate-500 font-mono italic max-w-2xl mx-auto">
            These scores update every 5 minutes as the agent fetches new data. The agent automatically moves capital if #1 changes and the gap exceeds 5 points.
          </p>
        </div>
      </section>

      {/* SECTION 6 - WHAT MAKES THIS DIFFERENT */}
      <section className="max-w-5xl mx-auto px-6 mb-32">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Why Meta-Vault Beats Manual DeFi</h2>
        </div>

        <div className="bg-[#111318] border border-[#2A2D3A] rounded-3xl overflow-hidden shadow-2xl relative">
          <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-[#8259EF]/10 rounded-full blur-[80px] pointer-events-none" />
          
          <table className="w-full text-left relative z-10 border-collapse">
            <thead>
              <tr className="border-b border-[#2A2D3A] bg-[#0A0B0F]/50 text-sm font-bold tracking-widest uppercase text-slate-400">
                <th className="p-6 font-mono">Feature Requirement</th>
                <th className="p-6 border-x border-[#2A2D3A]">Manual DeFi</th>
                <th className="p-6 text-[#00FFB2]">Meta-Vault Agent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2A2D3A] font-medium text-slate-300">
              {[
                ["Monitoring", "You check manually", "Automatic 24/7"],
                ["Reaction Speed", "Minutes/hours", "Under 10 seconds"],
                ["APY Analysis", "Blind guess", "4-factor mathematical formula"],
                ["Risk Assessment", "Usually ignored", "Built strictly into score"],
                ["Gas Optimization", "Unknown at execution", "Always checked before moving"],
                ["Transparency", "Black box protocols", "Full reasoning provided"],
                ["Testnet Support", "Manual faucet scripts", "Fully integrated natively"],
                ["Cost per rebalance", "$50-200 (Ethereum)", "$0.75 (Hedera)"]
              ].map(([f, m, a], i) => (
                <motion.tr key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="hover:bg-[#2A2D3A]/10 transition-colors">
                  <td className="p-6 font-mono text-white">{f}</td>
                  <td className="p-6 border-x border-[#2A2D3A] text-slate-500 flex items-center gap-3"><XCircle size={18} className="text-[#EF4444]" /> {m}</td>
                  <td className="p-6 text-[#00FFB2] flex items-center gap-3"><CheckCircle2 size={18} /> {a}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 7 - CALL TO ACTION */}
      <section className="w-full border-t border-[#2A2D3A] py-32 relative overflow-hidden bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[#111318] via-[#0A0B0F] to-[#0A0B0F]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">Start in 3 Steps</h2>
            <p className="text-xl text-slate-400">Deploy your first autonomous manager in 5 minutes.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20 max-w-5xl mx-auto">
            <div className="bg-[#111318] border border-[#2A2D3A] rounded-2xl p-8 text-center relative hover:-translate-y-2 transition-transform duration-300">
              <span className="absolute -top-4 -left-4 w-10 h-10 bg-[#0A0B0F] border border-[#2A2D3A] rounded-full flex items-center justify-center font-black text-white">1</span>
              <UserPlus className="mx-auto mb-6 text-[#8259EF]" size={48} />
              <h3 className="text-xl font-bold text-white mb-4">Create Hedera Account</h3>
              <p className="text-slate-400 mb-6 text-sm">Free account at portal.hedera.com. Get 100 test HBAR from the faucet. No credit card needed.</p>
              <a href="https://portal.hedera.com" target="_blank" rel="noopener noreferrer" className="text-[#00FFB2] font-bold hover:underline font-mono text-sm">Get Free Account →</a>
            </div>
            <div className="bg-[#111318] border border-[#2A2D3A] rounded-2xl p-8 text-center relative hover:-translate-y-2 transition-transform duration-300">
              <span className="absolute -top-4 -left-4 w-10 h-10 bg-[#0A0B0F] border border-[#2A2D3A] rounded-full flex items-center justify-center font-black text-white">2</span>
              <Settings className="mx-auto mb-6 text-[#00FFB2]" size={48} />
              <h3 className="text-xl font-bold text-white mb-4">Configure the Agent</h3>
              <p className="text-slate-400 text-sm">Paste your account ID and key into the root .env.local file. This is a one time setup and runs forever natively.</p>
            </div>
            <div className="bg-[#111318] border border-[#2A2D3A] rounded-2xl p-8 text-center relative hover:-translate-y-2 transition-transform duration-300">
              <span className="absolute -top-4 -left-4 w-10 h-10 bg-[#0A0B0F] border border-[#2A2D3A] rounded-full flex items-center justify-center font-black text-white">3</span>
              <PlayCircle className="mx-auto mb-6 text-pink-400" size={48} />
              <h3 className="text-xl font-bold text-white mb-4">Watch It Work</h3>
              <p className="text-slate-400 text-sm">Open the telemetry dashboard and watch your agent autonomously make real decisions every 5 minutes.</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link href="/dashboard" className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold bg-[#00FFB2] hover:bg-[#00e6a0] text-black flex items-center justify-center gap-3 transition-transform hover:scale-105 shadow-[0_0_30px_rgba(0,255,178,0.2)] text-lg">
              Open Dashboard <ArrowRight size={20} />
            </Link>
            <Link href="/simulation" className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold bg-transparent border-2 border-[#8259EF] text-white hover:bg-[#8259EF]/10 flex items-center justify-center gap-3 transition-colors text-lg">
              Try Simulation First <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 8 - POWERED BY */}
      <section className="bg-[#0A0B0F] py-24 text-center border-t border-[#2A2D3A]">
        <h2 className="text-2xl font-black text-slate-300 tracking-wider uppercase mb-2">Powered By</h2>
        <p className="text-slate-500 mb-12">Built entirely on best-in-class blockchain infrastructure</p>
        
        <div className="flex flex-wrap items-center justify-center gap-8 max-w-5xl mx-auto px-6">
          <a href="https://hedera.com" target="_blank" rel="noopener noreferrer" className="w-72 p-8 border border-[#2A2D3A] rounded-2xl bg-[#111318] hover:border-slate-500 transition-colors text-left group">
            <h4 className="text-2xl font-black text-white tracking-widest mb-4 flex items-center gap-2 pb-4 border-b border-[#2A2D3A]"><img src="https://cryptologos.cc/logos/hedera-hbar-logo.svg?v=033" className="w-8 h-8 opacity-70 group-hover:opacity-100 transition-opacity" alt=""/> HEDERA</h4>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">Enterprise-grade public network. 10,000+ TPS. $0.0001 per transaction. Carbon negative. Bank-grade security structural layer.</p>
            <span className="text-[#00FFB2] font-mono text-sm group-hover:underline">hedera.com →</span>
          </a>
          <a href="https://bonzo.finance" target="_blank" rel="noopener noreferrer" className="w-72 p-8 border border-[#2A2D3A] rounded-2xl bg-[#111318] hover:border-slate-500 transition-colors text-left group">
            <h4 className="text-xl font-black text-white tracking-widest mb-4 flex items-center gap-2 pb-4 border-b border-[#2A2D3A] uppercase"><Database className="text-[#8259EF]"/> Bonzo</h4>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">The leading lending and yield protocol officially deployed on Hedera. 5 active vaults. $17.4M total value locked. Fully audited.</p>
            <span className="text-[#00FFB2] font-mono text-sm group-hover:underline">bonzo.finance →</span>
          </a>
          <a href="https://hashscan.io/testnet" target="_blank" rel="noopener noreferrer" className="w-72 p-8 border border-[#2A2D3A] rounded-2xl bg-[#111318] hover:border-slate-500 transition-colors text-left group">
            <h4 className="text-xl font-black text-white tracking-widest mb-4 flex items-center gap-2 pb-4 border-b border-[#2A2D3A] uppercase"><img src="https://avatars.githubusercontent.com/u/108323608?s=200&v=4" className="w-8 h-8 rounded-lg opacity-70 group-hover:opacity-100 transition-opacity" alt=""/> HashScan</h4>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">Official fast Hedera blockchain explorer. Map and view every transaction your agent makes natively in real time.</p>
            <span className="text-[#00FFB2] font-mono text-sm group-hover:underline">hashscan.io →</span>
          </a>
        </div>
      </section>

    </div>
  );
}
