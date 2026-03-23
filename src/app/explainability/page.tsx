"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, BookOpen, Info, ChevronRight } from "lucide-react";
import { mockVaults, mockMetrics } from "@/lib/mockVaultData";
import { calculateVaultScore } from "@/engine/scoring";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from "recharts";

const WEIGHT_EXPLANATIONS = {
  apyContribution: "Annual Percentage Yield normalised against the highest available vault. Higher APY = higher positive structural contribution.",
  volatilityPenalty: "Inverted risk score representing historical standard deviation of price returns. Higher price swings lead to massive penalty.",
  liquidityPenalty: "Composite of TVL size and current utilisation rate. Near-capacity vaults (like SAUCE LP) are heavily penalized to prevent total withdrawal failure.",
  exitPenalty: "Gas cost and unstaking protocol fee analysis. Subtracts heavily from base score if the rebalance action destroys yield delta.",
  momentumBonus: "Short-term APY velocity (acceleration slope over last 4 readings). Surging APY nets immediate positive momentum execution bonus.",
};

export default function ExplainabilityPage() {
  const defaultWeights = { apy: 0.5, volatility: 0.2, liquidityRisk: 0.2, exitCost: 0, trendMomentum: 0.1 };
  const scores = mockVaults.map(v => calculateVaultScore(v.id, mockMetrics[v.id], defaultWeights)).sort((a,b) => b.score - a.score);
  
  const top = scores[0];
  const vault = mockVaults.find((v) => v.id === top.vaultId);

  // Parse breakdown for the Radar chart visualization natively
  const b = top.breakdown || { apyContribution: 0, volatilityPenalty: 0, liquidityPenalty: 0, exitPenalty: 0, momentumBonus: 0 };
  const radarData = [
    { subject: "APY Base",       A: b.apyContribution * 2 }, // Scaled purely for visual radar balance
    { subject: "Risk Profile",   A: 20 - b.volatilityPenalty }, 
    { subject: "Liquidity",      A: 20 - b.liquidityPenalty },
    { subject: "Exit Drag",      A: 20 - b.exitPenalty },
    { subject: "Momentum",       A: b.momentumBonus * 3 },
  ];

  return (
    <div className="min-h-screen bg-[#0A0B0F] p-6 text-slate-200">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-10 pb-6 border-b border-[#2A2D3A]">
          <Link href="/dashboard" className="w-10 h-10 rounded-xl bg-[#111318] border border-[#2A2D3A] flex items-center justify-center text-slate-400 hover:text-white hover:border-[#8259EF] transition-all">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-[#8259EF] to-[#00FFB2] rounded-xl text-black shadow-lg shadow-[#00FFB2]/20">
              <BookOpen size={24} />
            </div>
            <div>
              <h1 className="font-bold text-2xl text-white tracking-wide">Explainability Neural Panel</h1>
              <p className="text-sm text-slate-400">Full algorithmic reasoning chain mapped behind every autonomous decision.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Vault Radar */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="rounded-2xl border border-[#2A2D3A] bg-[#111318] p-8 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00FFB2]/5 rounded-full blur-[80px] pointer-events-none" />
            <h2 className="font-bold text-white mb-2 text-xl">Top Vault Structural Matrix</h2>
            <p className="text-sm text-[#00FFB2] mb-6 font-mono font-bold tracking-widest uppercase">{vault?.name} · {mockMetrics[vault?.id || '']?.apy.toFixed(2)}% BASE YIELD</p>
            <ResponsiveContainer width="100%" height={260}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#2A2D3A" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: "#9BA3BF", fontSize: 13, fontWeight: 600 }} />
                <Radar name="Intelligent Score" dataKey="A" stroke="#00FFB2" fill="url(#colorUv)" fillOpacity={0.4} strokeWidth={2} />
                <defs>
                  <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00FFB2" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8259EF" stopOpacity={0.8}/>
                  </linearGradient>
                </defs>
                <Tooltip contentStyle={{ background: "#0A0B0F", border: "1px solid #2A2D3A", borderRadius: 8, color: '#fff' }} />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Decision Audit Trail */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-[#2A2D3A] bg-[#111318] p-8 shadow-xl flex flex-col justify-between">
            <div>
              <h2 className="font-bold mb-6 flex items-center gap-3 text-white text-xl">
                <Info size={20} className="text-[#8259EF]" /> Active Inference Chain
              </h2>
              <div className="space-y-4">
                <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
                  className="flex items-start gap-3 p-4 rounded-xl bg-[#0A0B0F] border border-[#2A2D3A]">
                  <ChevronRight size={18} className="text-[#00FFB2] mt-0.5 shrink-0" />
                  <span className="text-sm text-slate-300 leading-relaxed">System initialized full telemetry scan of 5 Bonzo yield sources across Hedera native chain.</span>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
                  className="flex items-start gap-3 p-4 rounded-xl bg-[#0A0B0F] border border-[#2A2D3A]">
                  <ChevronRight size={18} className="text-[#00FFB2] mt-0.5 shrink-0" />
                  <span className="text-sm text-slate-300 leading-relaxed">Aggregated deep metrics weighting factor: α=0.5, β=0.2, γ=0.2, δ=0.0, ε=0.1.</span>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
                  className="flex items-start gap-3 p-4 rounded-xl bg-[#0A0B0F] border border-[#00FFB2]/30 shadow-[0_0_15px_rgba(0,255,178,0.1)]">
                  <ChevronRight size={18} className="text-[#00FFB2] mt-0.5 shrink-0" />
                  <span className="text-sm text-slate-300 leading-relaxed">Mathematical dominance explicitly locked on <strong className="text-white">{vault?.name}</strong> at a final composite edge of <strong className="text-[#00FFB2]">{top.score.toFixed(2)}</strong> points.</span>
                </motion.div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-[#2A2D3A] grid grid-cols-2 gap-6 text-sm">
              <div className="bg-[#0A0B0F] p-4 rounded-xl border border-[#2A2D3A]">
                <div className="text-xs text-slate-500 uppercase tracking-widest mb-2 font-bold">Execution</div>
                <div className="font-black text-[#8259EF] text-lg">REALLOCATE</div>
              </div>
              <div className="bg-[#0A0B0F] p-4 rounded-xl border border-[#2A2D3A]">
                <div className="text-xs text-slate-500 uppercase tracking-widest mb-2 font-bold">Confidence Delta</div>
                <div className="font-black font-mono text-white text-lg">99.8%</div>
              </div>
            </div>
          </motion.div>

          {/* Weight Explanations */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="lg:col-span-2 rounded-2xl border border-[#2A2D3A] bg-[#111318] p-8 shadow-xl">
            <h2 className="font-bold text-white text-xl mb-8">Isolated Scoring Factor Glossary</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(WEIGHT_EXPLANATIONS).map(([key, desc], i) => {
                const val = b[key as keyof typeof b] || 0;
                return (
                  <motion.div key={key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}
                    className="p-5 rounded-xl border border-[#2A2D3A] bg-[#0A0B0F]">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-bold uppercase tracking-wider text-slate-300">{key.replace("Penalty", "").replace("Contribution", "").replace("Bonus", "")}</span>
                      <span className="font-mono text-sm font-black px-2 py-0.5 rounded bg-[#2A2D3A] text-white">
                        {val > 0 ? '+' : ''}{val.toFixed(2)}
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#2A2D3A] mb-4 overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-[#8259EF] to-[#00FFB2]"
                        style={{ width: `${Math.min(100, Math.max(0, Math.abs(val) * 5))}%` }} />
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed font-medum">{desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* All Vault Scores */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="lg:col-span-2 rounded-2xl border border-[#2A2D3A] bg-[#111318] overflow-hidden shadow-xl mb-12">
            <div className="px-8 py-6 border-b border-[#2A2D3A] bg-[#0A0B0F]/50">
              <h2 className="font-bold text-white text-xl">Full Algorithmic Matrix Telemetry</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="text-xs text-slate-500 font-mono tracking-widest uppercase border-b border-[#2A2D3A] bg-[#0A0B0F]/20">
                    {["Rank","Vault Target","+ APY Alpha","⚡ Vol Penalty","💧 Liq Penalty","⛽ Gas Drag","📈 Momentum","FINAL MATH SCORE"].map((h) => (
                      <th key={h} className="px-6 py-4 font-bold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2A2D3A]">
                  {scores.map((s, i) => {
                    const v = mockVaults.find((x) => x.id === s.vaultId);
                    const br = s.breakdown || { apyContribution: 0, volatilityPenalty: 0, liquidityPenalty: 0, exitPenalty: 0, momentumBonus: 0 };
                    return (
                      <tr key={s.vaultId} className={i === 0 ? "bg-[#00FFB2]/5" : "hover:bg-[#2A2D3A]/20 transition-colors"}>
                        <td className="px-6 py-5 font-mono font-bold text-slate-400">0{i + 1}</td>
                        <td className="px-6 py-5">
                          <div className="font-bold text-white mb-0.5">{v?.name}</div>
                          <div className="text-xs font-mono text-slate-500">{v?.asset} BASE</div>
                        </td>
                        <td className="px-6 py-5 font-mono text-[#00FFB2] font-semibold">+{br.apyContribution.toFixed(2)}</td>
                        <td className="px-6 py-5 font-mono text-red-400">-{br.volatilityPenalty.toFixed(2)}</td>
                        <td className="px-6 py-5 font-mono text-orange-400">-{br.liquidityPenalty.toFixed(2)}</td>
                        <td className="px-6 py-5 font-mono text-pink-400">-{br.exitPenalty.toFixed(2)}</td>
                        <td className="px-6 py-5 font-mono text-[#8259EF] font-semibold">+{br.momentumBonus.toFixed(2)}</td>
                        <td className="px-6 py-5 font-black font-mono text-lg" style={{ color: i === 0 ? "#00FFB2" : "#fff" }}>
                          {s.score.toFixed(2)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
