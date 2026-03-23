"use client";
import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ShieldAlert, TrendingUp } from "lucide-react";
import { mockVaults, mockMetrics } from "@/lib/mockVaultData";
import { calculateVaultScore } from "@/engine/scoring";
import { Tooltip } from "../ui/Tooltip";

export function VaultTable() {
  const defaultWeights = { apy: 0.5, volatility: 0.2, liquidityRisk: 0.2, exitCost: 0, trendMomentum: 0.1 };
  const scores = mockVaults.map(v => calculateVaultScore(v.id, mockMetrics[v.id], defaultWeights));
  
  const sortedVaults = [...mockVaults].map(v => ({
    ...v,
    score: scores.find(s => s.vaultId === v.id)?.score || 0,
    metrics: mockMetrics[v.id]
  })).sort((a, b) => b.score - a.score);

  return (
    <div className="rounded-2xl border border-[#2A2D3A] bg-[#111318] overflow-hidden shadow-xl">
      <div className="px-6 py-5 border-b border-[#2A2D3A] flex items-center justify-between bg-[#0A0B0F]/50">
        <h2 className="font-semibold text-white tracking-wide">Live Bonzo Vault Matrix</h2>
        <span className="text-xs text-slate-500 font-mono bg-[#0A0B0F] px-3 py-1 rounded-full border border-[#2A2D3A]">{mockVaults.length} Active Targets</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b border-[#2A2D3A] text-xs text-slate-500 font-mono uppercase tracking-wider bg-[#0A0B0F]/20">
              <th className="px-6 py-4 font-medium">Vault Asset</th>
              <th className="px-6 py-4 font-medium text-right">TVL</th>
              <th className="px-6 py-4 font-medium text-right">APY</th>
              <th className="px-6 py-4 font-medium text-right">Utilization</th>
              <th className="px-6 py-4 font-medium text-right">Risk</th>
              <th className="px-6 py-4 font-medium text-right">Total Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2A2D3A]">
            {sortedVaults.map((v, i) => {
              const isTop = i === 0;
              return (
                <motion.tr
                  key={v.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`hover:bg-[#2A2D3A]/20 transition-colors ${isTop ? "bg-[#00FFB2]/5" : ""}`}
                >
                  <td className="px-6 py-4">
                    <Tooltip side="right" content={`${v.protocol} ${v.asset} Vault. Smart contracts are strictly audited. Fully supported natively by Hedera.`}>
                      <div className="flex items-center gap-4 cursor-help">
                        <div className="w-10 h-10 rounded-xl bg-[#0A0B0F] border border-[#2A2D3A] flex items-center justify-center text-xs font-mono font-bold text-slate-300 shadow-inner">
                          {v.asset.slice(0, 3)}
                        </div>
                        <div>
                          <div className="font-bold text-white mb-0.5 flex items-center gap-2">
                            {v.name}
                            {isTop && <span className="w-2 h-2 rounded-full bg-[#00FFB2] shadow-[0_0_8px_#00FFB2]" />}
                          </div>
                          <div className="text-xs text-slate-500 font-mono">{v.protocol}</div>
                        </div>
                      </div>
                    </Tooltip>
                  </td>
                  <td className="px-6 py-4 text-right font-mono text-slate-300">${(v.metrics.tvl / 1000000).toFixed(1)}M</td>
                  <td className="px-6 py-4 text-right font-mono text-[#00FFB2] font-bold">{v.metrics.apy.toFixed(2)}%</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <div className="w-20 h-2 bg-[#0A0B0F] rounded-full overflow-hidden border border-[#2A2D3A]">
                        <div
                          className="h-full rounded-full transition-all duration-1000"
                          style={{ width: `${v.metrics.utilization * 100}%`, background: v.metrics.utilization > 0.85 ? "#EF4444" : "#8259EF" }}
                        />
                      </div>
                      <span className="font-mono text-xs text-slate-400 w-8">{(v.metrics.utilization * 100).toFixed(0)}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={`inline-flex px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest border ${v.riskTier === 'SAFE' ? 'text-[#00FFB2] border-[#00FFB2]/20 bg-[#00FFB2]/5' : v.riskTier === 'MEDIUM' ? 'text-yellow-400 border-yellow-400/20 bg-yellow-400/5' : 'text-red-400 border-red-400/20 bg-red-400/5'}`}>
                      {v.riskTier}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Tooltip side="left" content="Risk-Adjusted Intelligent Score. Factors in APY, Liquidity Risk, Volatility Penalty, and Momentum curves.">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0A0B0F] border border-[#2A2D3A] cursor-help hover:border-[#8259EF] transition-colors group">
                        <TrendingUp className={`w-4 h-4 ${isTop ? 'text-[#00FFB2]' : 'text-[#8259EF]'} group-hover:scale-110 transition-transform`} />
                        <span className={`font-mono text-sm font-black ${isTop ? 'text-[#00FFB2]' : 'text-white'}`}>{v.score.toFixed(2)}</span>
                      </div>
                    </Tooltip>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
