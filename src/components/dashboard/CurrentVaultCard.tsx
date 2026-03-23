"use client";

import React from "react";
import { Tooltip } from "../ui/Tooltip";
import { ShieldCheck, CheckCircle2 } from "lucide-react";

export function CurrentVaultCard() {
  return (
    <div className="bg-[#111318] border border-[#2A2D3A] rounded-2xl p-6 relative overflow-hidden h-full flex flex-col shadow-xl">
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#00FFB2]/5 rounded-full blur-[80px] pointer-events-none" />
      
      <h3 className="text-white font-bold mb-6 font-mono text-sm tracking-widest uppercase">Your Money Is Here Right Now</h3>
      
      <div className="bg-[#0A0B0F] border border-[#00FFB2]/30 rounded-xl p-6 relative z-10 flex-1 shadow-[0_0_20px_rgba(0,255,178,0.05)]">
        <div className="flex justify-between items-start mb-6 border-b border-[#2A2D3A] pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00FFB2]/10 text-[#00FFB2] text-xs font-bold mb-4 font-mono tracking-widest uppercase border border-[#00FFB2]/20">
              <span className="w-2 h-2 rounded-full bg-[#00FFB2] animate-pulse" />
              Active Vault
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">HBAR Lending Vault</h2>
            
            <Tooltip side="top" content="This is the Hedera smart contract address for this vault. Your HBAR is held inside this contract on the blockchain. You can verify this on HashScan: hashscan.io/testnet">
              <span className="text-[#8259EF] font-mono text-xs hover:underline mt-2 block cursor-pointer select-none">Contract: 0.0.1234001</span>
            </Tooltip>
          </div>
          <div className="text-right">
            <span className="block text-slate-500 text-xs mb-1 font-mono uppercase tracking-widest">Deployed</span>
            <span className="text-2xl md:text-3xl font-black text-white">$1,000.00</span>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-y-8 gap-x-4 mb-8">
          <Tooltip side="top" content="Annual Percentage Yield. 9.92% means if you keep $1,000 here for one full year you will earn $99.20 in interest. Daily that is $0.27 added to your balance.">
            <div>
              <span className="text-slate-400 text-xs uppercase tracking-widest font-semibold block mb-2">APY (Yield)</span>
              <span className="text-[#00FFB2] font-mono font-bold text-xl drop-shadow-[0_0_5px_rgba(0,255,178,0.8)]">9.92%</span>
            </div>
          </Tooltip>

          <div>
            <span className="text-slate-400 text-xs uppercase tracking-widest font-semibold block mb-2">Earnings Rate</span>
            <div className="text-sm font-mono text-slate-300 leading-relaxed">
              <span className="text-[#00FFB2] font-bold">+$0.27</span> / day <br/>
              <span className="text-white">+$8.27</span> / mo <br/>
              <span className="text-white font-semibold">+$99.20</span> / yr
            </div>
          </div>

          <Tooltip side="top" content="Total Value Locked = $4,200,000. This means other people have also deposited $4.2M here. High TVL means: trusted vault, easy to withdraw anytime, enough liquidity that your $1,000 exit wont be a problem.">
            <div>
              <span className="text-slate-400 text-xs uppercase tracking-widest font-semibold block mb-2">TVL Depth</span>
              <span className="text-white font-mono font-bold text-lg">$4.2M</span>
            </div>
          </Tooltip>

          <Tooltip side="top" content="74% of this vault's capital is currently lent out. This is healthy. Above 85% gets dangerous because it means most funds are locked in loans and you might have to wait to withdraw. Your agent monitors this and moves out if it gets too high.">
            <div>
              <span className="text-slate-400 text-xs uppercase tracking-widest font-semibold block mb-2">Utilization</span>
              <span className="text-white font-mono font-bold text-lg">74%</span>
            </div>
          </Tooltip>
          
          <div>
            <span className="text-slate-400 text-xs uppercase tracking-widest font-semibold block mb-2">Risk Tier</span>
            <span className="text-[#00FFB2] font-mono font-bold text-sm bg-[#00FFB2]/10 px-3 py-1 rounded border border-[#00FFB2]/20">LOW</span>
          </div>

          <Tooltip side="top" content="This vault's smart contract code has been reviewed by independent security researchers. Audited = lower risk of bugs or exploits. The agent gives higher scores to audited vaults.">
            <div>
              <span className="text-slate-400 text-xs uppercase tracking-widest font-semibold block mb-2">Audited</span>
              <span className="text-white font-mono font-bold text-sm flex items-center gap-1.5">
                YES <ShieldCheck size={16} className="text-[#00FFB2] drop-shadow-[0_0_5px_rgba(0,255,178,0.8)]"/>
              </span>
            </div>
          </Tooltip>
        </div>
      </div>

      <div className="mt-8 space-y-6 flex-1">
        <div>
          <h4 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-3 font-mono">What this vault does:</h4>
          <p className="text-slate-300 text-sm leading-relaxed border-l-2 border-[#8259EF] pl-4 italic">
            "Your HBAR is being lent to borrowers on Bonzo Finance. They pay interest to borrow your HBAR. That interest directly funds your 9.92% APY."
          </p>
        </div>
        
        <div>
          <h4 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-3 font-mono">Why AI chose this vault:</h4>
          <ul className="text-sm font-medium text-slate-300 space-y-3">
            <li className="flex gap-3"><CheckCircle2 size={18} className="text-[#00FFB2] shrink-0" /> Highest risk-adjusted score (71.3)</li>
            <li className="flex gap-3"><CheckCircle2 size={18} className="text-[#00FFB2] shrink-0" /> Rising APY trajectory detected over past 6 hours</li>
            <li className="flex gap-3"><CheckCircle2 size={18} className="text-[#00FFB2] shrink-0" /> $4.2M TVL functionally ensures frictionless execution exit anytime</li>
            <li className="flex gap-3"><CheckCircle2 size={18} className="text-[#00FFB2] shrink-0" /> Verified audited smart contract integrity</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
