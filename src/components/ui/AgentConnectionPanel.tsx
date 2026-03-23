import React from "react";
import { Tooltip } from "./Tooltip";
import { Activity } from "lucide-react";

interface AgentConnectionPanelProps {
  account: string;
  network: string;
  mode: string;
  capital: number;
  lastScan: string;
  nextScan: string;
  cycles: number;
}

export function AgentConnectionPanel({ 
  account, network, mode, capital, lastScan, nextScan, cycles 
}: AgentConnectionPanelProps) {
  
  return (
    <div className="w-full bg-[#111318] border-l-4 border-l-[#00FFB2] border-y border-r border-[#2A2D3A] rounded-r-xl p-6 shadow-[0_0_30px_rgba(0,255,178,0.05)] relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#00FFB2]/5 rounded-full blur-[80px] pointer-events-none" />
      
      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FFB2] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00FFB2]"></span>
        </div>
        <h2 className="text-white font-bold tracking-widest text-sm flex items-center gap-2 font-mono">
          <Activity size={16} className="text-[#00FFB2]" />
          AGENT LIVE
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
        <Tooltip content="This is your Hedera account ID. The agent uses this account to sign and send all transactions on the Hedera network. All vault deposits and withdrawals come from and go to this account." side="bottom">
          <div className="flex flex-col border-b border-[#2A2D3A] md:border-none pb-4 md:pb-0">
            <span className="text-[#9BA3BF] text-xs font-semibold uppercase tracking-wider mb-2">Account (Operator)</span>
            <span className="text-white font-mono font-bold text-lg">{account}</span>
          </div>
        </Tooltip>

        <Tooltip content="Testnet means this is a practice environment. Testnet HBAR has no real monetary value. Everything works exactly like mainnet but you cannot lose real money here. Switch to mainnet only when fully tested." side="bottom">
          <div className="flex flex-col border-b border-[#2A2D3A] md:border-none pb-4 md:pb-0">
            <span className="text-[#9BA3BF] text-xs font-semibold uppercase tracking-wider mb-2">Network</span>
            <span className="text-[#00FFB2] font-mono font-bold text-lg">{network.toUpperCase()}</span>
          </div>
        </Tooltip>

        <Tooltip content="LIVE means the agent is executing real transactions on the Hedera testnet blockchain. DEMO mode uses fake simulated transactions. DRYRUN mode fetches real data but does not execute." side="bottom">
          <div className="flex flex-col border-b border-[#2A2D3A] md:border-none pb-4 md:pb-0">
            <span className="text-[#9BA3BF] text-xs font-semibold uppercase tracking-wider mb-2">Mode</span>
            <span className={`font-mono font-bold text-lg ${mode.toLowerCase() === 'live' ? 'text-[#8259EF]' : 'text-orange-400'}`}>{mode.toUpperCase()}</span>
          </div>
        </Tooltip>

        <Tooltip content="This is how much USD value the agent is managing. Set in your .env.local file as AGENT_INITIAL_USD. The agent will deploy this amount into the best vault." side="bottom">
          <div className="flex flex-col border-b border-[#2A2D3A] md:border-none pb-4 md:pb-0">
            <span className="text-[#9BA3BF] text-xs font-semibold uppercase tracking-wider mb-2">Deployed Capital</span>
            <span className="text-white font-mono font-bold text-lg">${capital.toLocaleString()}</span>
          </div>
        </Tooltip>

        <Tooltip content="The agent scans all 5 Bonzo vaults every 5 minutes. This shows how long ago the last scan completed. Each scan fetches fresh APY, TVL and price data." side="bottom">
          <div className="flex flex-col">
            <span className="text-[#9BA3BF] text-xs font-semibold uppercase tracking-wider mb-2">Last Scan</span>
            <span className="text-slate-300 font-mono text-base">{lastScan}</span>
          </div>
        </Tooltip>

        <Tooltip content="Countdown to the next automatic scan cycle. The agent wakes up every 300 seconds (5 minutes) and checks if a better vault is available." side="bottom">
          <div className="flex flex-col">
            <span className="text-[#9BA3BF] text-xs font-semibold uppercase tracking-wider mb-2">Next Scan</span>
            <span className="text-slate-300 font-mono text-base">{nextScan}</span>
          </div>
        </Tooltip>

        <Tooltip content="Total number of scan cycles completed since startup. Each cycle = one full scan, score, and decision loop. Higher number = agent has been running longer." side="bottom">
          <div className="flex flex-col">
            <span className="text-[#9BA3BF] text-xs font-semibold uppercase tracking-wider mb-2">Total Cycles</span>
            <span className="text-white font-mono font-bold text-base">#{cycles}</span>
          </div>
        </Tooltip>
      </div>
    </div>
  );
}
