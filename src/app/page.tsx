"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Shield, Brain, Zap, ArrowRight, BarChart } from 'lucide-react';
import { LandingSections } from '@/components/landing/LandingSections';
import { ConnectWallet } from '@/components/ui/ConnectWallet';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0A0B0F] text-slate-200 font-sans selection:bg-[#8259EF]/30 overflow-x-hidden">
      
      {/* Dynamic Glassmorphism Nav Component */}
      <nav className="border-b border-[#2A2D3A] bg-[#0A0B0F]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer select-none">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8259EF] to-[#00FFB2] flex items-center justify-center shadow-lg shadow-[#00FFB2]/20">
              <Brain className="text-black" size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-white select-none">Meta-Vault</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <Link href="/dashboard" className="hover:text-[#00FFB2] transition-colors">Dashboard</Link>
            <Link href="/simulation" className="hover:text-[#00FFB2] transition-colors">Simulation Console</Link>
            <Link href="/explainability" className="hover:text-[#00FFB2] transition-colors">AI Explainability</Link>
          </div>

          <div className="flex gap-4 items-center">
             <ConnectWallet />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-32 pb-24 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00FFB2]/30 bg-[#00FFB2]/10 text-[#00FFB2] mb-8 font-mono text-sm max-w-fit mx-auto cursor-default">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FFB2] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00FFB2]"></span>
            </span>
            Hedera Network Live
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter mb-8 leading-tight">
            The Autonomous <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8259EF] to-[#00FFB2]">
              DeFi Portfolio Manager
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed font-medium">
            While existing vaults optimize yield within static strategies, Meta-Vault optimizes across strategies. 
            Dynamically reallocate your capital using predictive, risk-aware AI decision making directly on Hedera.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link href="/simulation" className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold bg-[#00FFB2] hover:bg-[#00e6a0] text-black flex items-center justify-center gap-3 transition-all transform hover:scale-105 shadow-xl shadow-[#00FFB2]/20 text-lg">
              Enter Simulation Matrix
              <ArrowRight size={22} />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="bg-[#111318] border-t border-[#2A2D3A] py-24 relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#8259EF]/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="p-8 rounded-2xl bg-[#0A0B0F] border border-[#2A2D3A] hover:border-[#8259EF] transition-group cursor-default group">
              <Shield className="text-[#2A2D3A] group-hover:text-[#8259EF] transition-colors mb-6" size={48} />
              <h3 className="text-2xl font-bold text-white mb-4">Risk-Aware Routing</h3>
              <p className="text-slate-400 leading-relaxed">
                Evaluates systemic volatility, liquidity depth, and exit costs mathematically to prevent impermanent loss before it triggers.
              </p>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="p-8 rounded-2xl bg-[#0A0B0F] border border-[#2A2D3A] hover:border-[#00FFB2] transition-colors cursor-default group">
              <Zap className="text-[#2A2D3A] group-hover:text-[#00FFB2] transition-colors mb-6" size={48} />
              <h3 className="text-2xl font-bold text-white mb-4">Predictive Analytics</h3>
              <p className="text-slate-400 leading-relaxed">
                Aggregates Mirror Node telemetry to preempt whale inflow spikes and execute early yield advantages mathematically.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="p-8 rounded-2xl bg-[#0A0B0F] border border-[#2A2D3A] hover:border-[#8259EF] transition-colors cursor-default group">
              <BarChart className="text-[#2A2D3A] group-hover:text-[#8259EF] transition-colors mb-6" size={48} />
              <h3 className="text-2xl font-bold text-white mb-4">Portfolio Rebalancing</h3>
              <p className="text-slate-400 leading-relaxed">
                Split your capital across Safe, Medium, and High-Yield risk tiers autonomously based on your precise risk matrix thresholds.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <LandingSections />

    </div>
  );
}
