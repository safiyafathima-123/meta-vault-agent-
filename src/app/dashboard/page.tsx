"use client";

import React from "react";
import Link from "next/link";
import { Brain } from "lucide-react";

import { BeginnerGuide } from "@/components/ui/BeginnerGuide";
import { VaultTable } from "@/components/dashboard/VaultTable";
import { ApyChart } from "@/components/dashboard/ApyChart";
import { AgentConnectionPanel } from "@/components/ui/AgentConnectionPanel";
import { AgentActivityFeed } from "@/components/ui/AgentActivityFeed";
import { AgentWorkplacePanel } from "@/components/ui/AgentWorkplacePanel";
import { CurrentVaultCard } from "@/components/dashboard/CurrentVaultCard";
import { RebalanceTimeline } from "@/components/dashboard/RebalanceTimeline";
import { ConnectWallet } from "@/components/ui/ConnectWallet";
import { SafetyNotice } from "@/components/ui/SafetyNotice";
import { useWallet } from "@/context/WalletContext";

export default function DashboardPage() {
  const { isConnected, accountId, network, balance, walletType } = useWallet();

  return (
    <div className="min-h-screen bg-[#0A0B0F] text-slate-200 font-sans pb-20 selection:bg-[#8259EF]/30">
      
      {/* Onboarding UI */}
      <BeginnerGuide />
      <SafetyNotice />
      
      {/* Global Navigation Component */}
      <nav className="border-b border-[#2A2D3A] bg-[#0A0B0F]/80 backdrop-blur-md sticky top-0 z-50 mb-8">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 cursor-pointer outline-none">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8259EF] to-[#00FFB2] flex items-center justify-center shadow-lg shadow-[#00FFB2]/20">
              <Brain className="text-black" size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-white select-none">Meta-Vault</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <Link href="/dashboard" className="text-[#00FFB2] font-bold border-b-2 border-[#00FFB2] pb-1">Dashboard</Link>
            <Link href="/simulation" className="hover:text-[#00FFB2] transition-colors">Simulation Console</Link>
            <Link href="/explainability" className="hover:text-[#00FFB2] transition-colors">AI Explainability</Link>
          </div>

          <div className="flex gap-4 items-center">
             <ConnectWallet />
          </div>
        </div>
      </nav>

      {/* Main Grid Flow Strategy */}
      <div className="max-w-7xl mx-auto px-6 space-y-8 animate-in fade-in duration-500">
        {/* Conditional Wallet UI Prompts */}
        {!isConnected && (
          <div className="relative mb-2 text-center py-10 px-6 border-2 border-dashed border-[#00FFB2]/30 bg-[#111318] rounded-2xl flex flex-col items-center justify-center gap-5 shadow-[0_0_40px_rgba(0,255,178,0.05)]">
            <h3 className="text-xl font-bold text-white tracking-wide">Connect Wallet to see your portfolio</h3>
            <p className="text-slate-400 text-sm max-w-lg mb-2">The data currently displayed is running on a live decentralized testnet simulation. Connect HashPack or MetaMask to replace this with your actual on-chain portfolio.</p>
            <ConnectWallet />
          </div>
        )}
        
        {isConnected && walletType === "manual" && (
          <div className="mb-2 p-5 bg-yellow-500/10 border border-yellow-500/20 rounded-xl flex items-center justify-center gap-3 text-yellow-500 text-sm font-bold tracking-wide shadow-lg">
            <span>⚡ Read-only mode — connect HashPack or MetaMask securely to execute autonomous vault strategies.</span>
          </div>
        )}

        {/* Top Header System Parameters */}
        <AgentConnectionPanel 
          account={isConnected ? (accountId || "Unknown") : "0.0.8066557"}
          network={isConnected ? (network === "testnet" ? "Testnet" : "Mainnet") : "Testnet"}
          mode={isConnected && walletType === "manual" ? "READ-ONLY" : "LIVE"}
          capital={isConnected && balance !== null ? balance : 1000}
          lastScan="2m ago"
          nextScan="3m"
          cycles={47}
        />

        {/* Dual Pillar Engine Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-7 h-full flex flex-col gap-8">
            <CurrentVaultCard />
            <VaultTable />
            <ApyChart />
          </div>
          
          <div className="lg:col-span-5 flex flex-col gap-8 h-full">
            <AgentActivityFeed />
            <AgentWorkplacePanel />
          </div>

        </div>

        {/* Global Action Logging Frame */}
        <RebalanceTimeline />

      </div>
    </div>
  );
}
