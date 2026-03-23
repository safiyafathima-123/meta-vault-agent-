"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Database, LineChart, Shield, Zap, X, ChevronRight, ChevronLeft } from "lucide-react";

export function BeginnerGuide() {
  const [isOpen, setIsOpen] = useState(false);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    // Only show once per local storage flag
    const hasSeenGuide = localStorage.getItem("metaVaultGuideShown");
    if (!hasSeenGuide) {
      setTimeout(() => setIsOpen(true), 1000); // Small delay for effect
    }
  }, []);

  const closeGuide = () => {
    setIsOpen(false);
    localStorage.setItem("metaVaultGuideShown", "true");
  };

  const nextSlide = () => {
    if (slide < 3) setSlide(slide + 1);
    else closeGuide();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-[#111318] border border-[#00FFB2]/30 shadow-[0_0_50px_rgba(0,255,178,0.1)] rounded-2xl p-8 max-w-xl w-full relative"
        >
          <button onClick={closeGuide} className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors">
            <X size={24} />
          </button>

          <div className="min-h-[320px]">
            {/* SLIDE 1 */}
            {slide === 0 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#8259EF] to-[#00FFB2] flex items-center justify-center shadow-lg shadow-[#00FFB2]/20 mb-6">
                  <Zap className="text-black" size={32} />
                </div>
                <h2 className="text-4xl font-black text-white tracking-tight">Welcome to Meta-Vault</h2>
                <p className="text-[#00FFB2] font-mono uppercase tracking-widest text-sm font-semibold">Don't chase yield. Predict it.</p>
                <div className="text-slate-300 text-lg leading-relaxed space-y-4">
                  <p>This AI agent automatically manages your HBAR across 5 yield vaults on Hedera Hashgraph.</p>
                  <p>It wakes up every 5 minutes, scores all vaults, and moves your money to the best one automatically.</p>
                  <p className="text-white font-medium">You just watch the dashboard.</p>
                </div>
              </motion.div>
            )}

            {/* SLIDE 2 */}
            {slide === 1 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <Database className="text-[#8259EF] mb-4" size={40} />
                <h2 className="text-2xl font-bold text-white mb-2">The 5 Vaults</h2>
                <p className="text-slate-400 mb-6">Your agent continually monitors these 5 destinations:</p>
                
                <div className="space-y-3 font-mono text-sm">
                  <div className="flex justify-between items-center p-3 rounded-lg bg-[#0A0B0F] border border-[#2A2D3A]">
                    <span className="text-white">USDC Stable</span>
                    <div className="flex gap-4"><span>5.41%</span> <span className="text-[#00FFB2]">🟢 SAFEST</span></div>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-[#0A0B0F] border border-[#2A2D3A]">
                    <span className="text-white">HBAR Lending</span>
                    <div className="flex gap-4"><span>9.92%</span> <span className="text-[#00FFB2]">🟢 SAFE</span></div>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-[#0A0B0F] border border-[#2A2D3A]">
                    <span className="text-white">HBARx Staking</span>
                    <div className="flex gap-4"><span>14.54%</span> <span className="text-yellow-400">🟡 MEDIUM</span></div>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-[#0A0B0F] border border-[#2A2D3A]">
                    <span className="text-white">SAUCE Yield</span>
                    <div className="flex gap-4"><span>29.60%</span> <span className="text-red-400">🔴 HIGH RISK</span></div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-[#8259EF]/10 border border-[#8259EF]/30 rounded-lg text-[#8259EF] font-medium text-sm">
                  The agent does NOT just pick the highest APY. It strategically picks the best RISK-ADJUSTED return.
                </div>
              </motion.div>
            )}

            {/* SLIDE 3 */}
            {slide === 2 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <LineChart className="text-[#00FFB2] mb-4" size={40} />
                <h2 className="text-2xl font-bold text-white mb-2">The Secret Mathematical Formula</h2>
                <p className="text-slate-400 mb-6">How the agent strictly scores each vault to protect your capital:</p>
                
                <div className="bg-[#0A0B0F] border border-[#2A2D3A] p-6 rounded-xl font-mono text-sm space-y-4">
                  <div className="flex justify-between"><span className="text-[#00FFB2]">+(APY × 50%)</span> <span className="text-slate-500">← yield matters most</span></div>
                  <div className="flex justify-between"><span className="text-red-400">-(Volatility × 20%)</span> <span className="text-slate-500">← price swings are bad</span></div>
                  <div className="flex justify-between"><span className="text-orange-400">-(Liquidity × 20%)</span> <span className="text-slate-500">← low TVL is dangerous</span></div>
                  <div className="flex justify-between"><span className="text-[#8259EF]">+(Momentum × 10%)</span> <span className="text-slate-500">← rising APY is good</span></div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mt-4">
                  This is exactly why SAUCE YIELD (29% APY) correctly scores LOWER structurally than HBAR LENDING (9.92% APY). 
                  The wild price swings and low TVL literally kill its score.
                </p>
              </motion.div>
            )}

            {/* SLIDE 4 */}
            {slide === 3 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <Shield className="text-[#00FFB2] mb-4" size={40} />
                <h2 className="text-2xl font-bold text-white mb-2">How to Use This Project</h2>
                <p className="text-slate-400 mb-6">Three robust environments to explore:</p>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-[#00FFB2] font-bold">📊 Dashboard</h4>
                    <p className="text-slate-300 text-sm">Watch your agent work in real time. See authentic vault scores, decisions and live testnet transactions.</p>
                  </div>
                  <div>
                    <h4 className="text-[#8259EF] font-bold">🧪 Simulation Console</h4>
                    <p className="text-slate-300 text-sm">Test different formula weight settings. See specifically how changing priorities dramatically affects vault selection.</p>
                  </div>
                  <div>
                    <h4 className="text-orange-400 font-bold">🧠 AI Explainability</h4>
                    <p className="text-slate-300 text-sm">Analyze every mathematical decision the agent makes. See exactly why it strategically picked one vault over another.</p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          <div className="mt-10 flex items-center justify-between pt-6 border-t border-[#2A2D3A]">
            <div className="flex gap-2">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className={`h-2 rounded-full transition-all ${i === slide ? 'w-8 bg-[#00FFB2]' : 'w-2 bg-[#2A2D3A]'}`} />
              ))}
            </div>
            
            <div className="flex gap-3">
              {slide > 0 && (
                <button onClick={() => setSlide(slide - 1)} className="px-4 py-2 font-medium text-slate-400 hover:text-white transition-colors">
                  Back
                </button>
              )}
              <button 
                onClick={nextSlide} 
                className="px-6 py-2.5 rounded-lg font-bold bg-[#00FFB2] text-black hover:bg-[#00e6a0] transition-colors flex items-center gap-2"
              >
                {slide === 3 ? "Start Exploring" : "Next"} 
                {slide !== 3 && <ChevronRight size={18} />}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
