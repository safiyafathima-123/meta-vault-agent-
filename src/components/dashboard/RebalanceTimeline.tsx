"use client";

import React from "react";
import { Tooltip } from "../ui/Tooltip";
import { History, ArrowRight } from "lucide-react";

export function RebalanceTimeline() {
  return (
    <div className="bg-[#111318] border border-[#2A2D3A] rounded-2xl p-6 w-full shadow-xl">
      <h3 className="font-bold text-white mb-8 uppercase tracking-widest text-sm font-mono flex items-center gap-2">
        <History size={16} className="text-[#8259EF]" />
        Algorithmic Rebalancing History
      </h3>

      <div className="relative border-l border-[#2A2D3A] ml-2.5 sm:ml-4 space-y-12 pb-6 pt-4">
        
        {/* Today Label */}
        <div className="relative">
          <span className="absolute -left-12 sm:-left-[72px] -top-8 text-[11px] font-bold text-slate-500 uppercase tracking-widest bg-[#0A0B0F] px-2 py-1 rounded border border-[#2A2D3A]">Today</span>
          
          <Tooltip side="top" content={
            <div className="space-y-3">
              <p className="text-sm">Agent detected HBAR Lending vault score rose from 65.0 to 71.3 after APY increased from 8.7% to 9.92% over 6 hours.</p>
              <div className="border-y border-[#00FFB2]/20 py-2 font-mono space-y-1">
                <div>Score diff: +7.2 (threshold 5.0)</div>
                <div>Annual gain: +$314 vs gas cost $0.75</div>
                <div className="text-[#00FFB2] font-bold">Benefit ratio: 418x</div>
              </div>
              <div className="space-y-1">
                <span className="text-[#8259EF] font-bold uppercase tracking-wider block mb-1">3 TXs executed:</span>
                1. Harvest BONZO rewards — TX confirmed<br/>
                2. Withdraw from USDC Stable — TX confirmed<br/>
                3. Deposit to HBAR Lending — TX confirmed
              </div>
              <div className="text-[#00FFB2] font-bold mt-2 pt-2 border-t border-[#00FFB2]/10">Total execution time: 8.3s</div>
            </div>
          }>
            <div className="flex gap-6 items-start -ml-[7px] cursor-help group">
              <div className="w-[15px] h-[15px] rounded-full bg-[#8259EF] border-4 border-[#0A0B0F] shadow-[0_0_15px_#8259EF] shrink-0 mt-3" />
              <div className="bg-[#0A0B0F] border border-[#2A2D3A] group-hover:border-[#8259EF]/50 transition-colors rounded-xl p-5 md:p-6 flex-1 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#8259EF]/5 rounded-bl-[100px] pointer-events-none" />
                
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-[#8259EF] font-mono font-bold px-3 py-1 rounded bg-[#8259EF]/10 text-xs border border-[#8259EF]/20 tracking-wider">REALLOCATE</span>
                  <span className="text-slate-500 font-mono text-sm font-semibold">14:30:08</span>
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 font-mono text-sm mb-6 bg-[#111318] p-4 rounded-xl border border-[#2A2D3A] w-fit shadow-inner">
                  <div>
                    <span className="text-slate-500 block text-[10px] tracking-widest uppercase mb-1">From</span>
                    <span className="text-slate-300 font-semibold string whitespace-nowrap">USDC Stable</span>
                    <span className="text-slate-600 text-xs ml-2">(64.1)</span>
                  </div>
                  <ArrowRight size={18} className="text-[#8259EF] rotate-90 sm:rotate-0" />
                  <div>
                    <span className="text-slate-500 block text-[10px] tracking-widest uppercase mb-1">To</span>
                    <span className="text-[#00FFB2] font-bold whitespace-nowrap drop-shadow-[0_0_8px_rgba(0,255,178,0.2)]">HBAR Lending</span>
                    <span className="text-[#00FFB2]/60 text-xs ml-2">(71.3)</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-medium">
                  <span className="text-[#00FFB2] font-mono bg-[#00FFB2]/5 px-3 py-1 rounded-lg">Gain: +$314/year expected</span>
                  <span className="text-pink-400 font-mono bg-pink-500/5 px-3 py-1 rounded-lg">Gas: $0.75 paid</span>
                  <span className="text-slate-400 font-mono hover:text-white transition-colors underline decoration-slate-700 underline-offset-4 cursor-pointer">View HashScan TX ↗</span>
                </div>
              </div>
            </div>
          </Tooltip>
        </div>

        {/* Earlier Today */}
        <div className="relative">
          <div className="flex gap-6 items-start -ml-[7px] cursor-help group">
            <div className="w-[15px] h-[15px] rounded-full bg-[#8259EF] border-4 border-[#0A0B0F] shrink-0 mt-3" />
            <div className="bg-[#0A0B0F] border border-[#2A2D3A] group-hover:border-[#8259EF]/30 transition-colors rounded-xl p-5 md:p-6 flex-1 opacity-70 group-hover:opacity-100 shadow-md">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-[#8259EF] font-mono font-bold px-3 py-1 rounded bg-[#8259EF]/10 text-xs border border-[#8259EF]/20 tracking-wider">REALLOCATE</span>
                <span className="text-slate-500 font-mono text-sm font-semibold">09:15:22</span>
              </div>
              
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 font-mono text-sm mb-6 bg-[#111318] p-4 rounded-xl border border-[#2A2D3A] w-fit shadow-inner">
                <div>
                  <span className="text-slate-500 block text-[10px] tracking-widest uppercase mb-1">From</span>
                  <span className="text-slate-300 font-semibold whitespace-nowrap">HBARx Staking</span>
                  <span className="text-slate-600 text-xs ml-2">(58.2)</span>
                </div>
                <ArrowRight size={18} className="text-[#8259EF] rotate-90 sm:rotate-0" />
                <div>
                  <span className="text-slate-200 font-bold whitespace-nowrap">USDC Stable</span>
                  <span className="text-slate-500 text-xs ml-2">(65.8)</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-medium">
                <span className="text-[#00FFB2] font-mono bg-[#00FFB2]/5 px-3 py-1 rounded-lg">Gain: +$72/year expected</span>
                <span className="text-pink-400 font-mono bg-pink-500/5 px-3 py-1 rounded-lg">Gas: $0.75 paid</span>
              </div>
            </div>
          </div>
        </div>

        {/* Yesterday Label */}
        <div className="relative pt-6">
          <span className="absolute -left-14 sm:-left-[82px] -top-2 text-[11px] font-bold text-slate-500 uppercase tracking-widest bg-[#0A0B0F] px-2 py-1 rounded border border-[#2A2D3A]">Yesterday</span>
          
          <div className="flex gap-6 items-start -ml-[7px]">
            <div className="w-[15px] h-[15px] rounded-full bg-slate-600 border-4 border-[#0A0B0F] shrink-0 mt-3" />
            <div className="bg-[#0A0B0F] border border-[#2A2D3A] rounded-xl p-5 flex-1 opacity-50 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-full h-full bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.02)_50%,transparent_75%,transparent_100%)] bg-[length:10px_10px]" />
              
              <div className="flex flex-wrap items-center gap-4 relative z-10">
                <span className="text-slate-400 font-mono font-bold px-3 py-1 rounded bg-[#2A2D3A] text-xs border border-slate-700 tracking-wider">HOLD (48 CYCLES)</span>
                <span className="text-slate-500 font-mono text-sm font-semibold">16:45:00</span>
                <span className="text-slate-400 text-sm font-medium italic">Agent evaluated optimal metrics and deliberately engaged HOLD threshold for 4 hours. No manual intervention required.</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
