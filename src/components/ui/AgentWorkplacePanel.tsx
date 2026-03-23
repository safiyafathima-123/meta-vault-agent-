"use client";

import React from "react";
import { Tooltip } from "./Tooltip";
import { Network, Database, Globe, LineChart } from "lucide-react";

export function AgentWorkplacePanel() {
  const connections = [
    {
      id: 'bonzo',
      name: 'BONZO FINANCE',
      icon: <Database size={24} className="text-[#8259EF]" />,
      stats: ['5 Vaults', 'Live APY', 'TVL Data'],
      status: '🟢 Connected',
      tooltip: "Bonzo Finance is a lending and yield protocol built on Hedera Hashgraph. Your agent fetches live vault data from here every 5 minutes including APY rates, TVL, utilization rates and reward token emissions. Website: bonzo.finance"
    },
    {
      id: 'mirror',
      name: 'HEDERA MIRROR',
      icon: <Network size={24} className="text-[#00FFB2]" />,
      stats: ['Your Balance', 'TX History', 'Liquidity'],
      status: '🟢 Connected',
      tooltip: "The Hedera Mirror Node is a public read-only API that lets you query historical blockchain data. Your agent uses it to check liquidity flows, verify your account balance, and read transaction history without spending gas."
    },
    {
      id: 'oracle',
      name: 'COINGECKO ORACLE',
      icon: <LineChart size={24} className="text-orange-400" />,
      stats: ['HBAR Price', 'Volatility', 'Market Data'],
      status: '🟢 Connected',
      tooltip: "CoinGecko provides live cryptocurrency price data. Your agent uses it to get the current USD price of HBAR, USDC, SAUCE and other tokens. This feeds the volatility calculation which helps score vault risk accurately."
    },
    {
      id: 'testnet',
      name: 'HEDERA TESTNET',
      icon: <Globe size={24} className="text-blue-400" />,
      stats: ['Your Account', '0.0.8066557', 'Executes TXs'],
      status: '🟢 Connected',
      tooltip: "Hedera Testnet is a copy of the Hedera mainnet for testing purposes. Transactions are real blockchain transactions but HBAR has no value. Your account 0.0.8066557 lives here. All agent transactions execute on this network."
    }
  ];

  return (
    <div className="bg-[#111318] border border-[#2A2D3A] rounded-2xl p-6">
      <h3 className="font-bold text-white mb-6 uppercase tracking-wider text-sm font-mono flex items-center gap-2">
        <Network size={16} className="text-[#00FFB2]" />
        Where Your Agent Works
      </h3>
      
      <div className="grid grid-cols-2 gap-4">
        {connections.map(conn => (
          <Tooltip key={conn.id} content={conn.tooltip} side="top">
            <div className="bg-[#0A0B0F] border border-[#2A2D3A] rounded-xl p-4 hover:border-[#8259EF] transition-group cursor-help w-full">
              <div className="flex justify-between items-start mb-4">
                {conn.icon}
              </div>
              <h4 className="text-white font-bold text-sm mb-3 min-h-[40px] leading-tight">{conn.name}</h4>
              <ul className="space-y-1.5 mb-4">
                {conn.stats.map((stat, i) => (
                  <li key={i} className="text-[#9BA3BF] text-xs font-mono">{stat}</li>
                ))}
              </ul>
              <div className="pt-3 border-t border-[#2A2D3A]">
                <span className="text-white font-mono text-xs shadow-sm">{conn.status}</span>
              </div>
            </div>
          </Tooltip>
        ))}
      </div>
    </div>
  );
}
