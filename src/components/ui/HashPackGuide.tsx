"use client";
import React from "react";
import { X, ExternalLink } from "lucide-react";

export function HashPackGuide({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in zoom-in duration-200">
      <div className="bg-[#111318] border border-[#2A2D3A] rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-[#2A2D3A] flex items-center justify-between bg-[#0A0B0F]/50 sticky top-0 z-10">
          <h2 className="text-lg font-black text-white tracking-wide">GET STARTED WITH HASHPACK</h2>
          <button onClick={onClose} className="p-2 hover:bg-[#2A2D3A] rounded-xl text-slate-400 transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-8 overflow-y-auto space-y-10">
          
          <div className="space-y-2.5 relative pl-10">
             <div className="absolute top-0 left-0 w-6 h-6 rounded-full bg-[#8259EF]/20 text-[#8259EF] font-bold flex items-center justify-center text-xs ring-4 ring-[#111318]">1</div>
             <div className="absolute top-6 left-3 w-px h-full bg-[#2A2D3A]" />
             <h3 className="text-white font-bold text-base">Install HashPack</h3>
             <p className="text-slate-400 text-sm leading-relaxed">Download the Chrome extension or mobile app</p>
             <a href="https://www.hashpack.app/download" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-lg bg-[#8259EF]/10 text-[#8259EF] hover:bg-[#8259EF]/20 hover:text-[#9b76f5] transition-colors mt-2">
               Download HashPack <ExternalLink size={14} />
             </a>
          </div>

          <div className="space-y-2.5 relative pl-10">
             <div className="absolute top-0 left-0 w-6 h-6 rounded-full bg-[#2A2D3A] text-slate-300 font-bold flex items-center justify-center text-xs ring-4 ring-[#111318]">2</div>
             <div className="absolute top-6 left-3 w-px h-full bg-[#2A2D3A]" />
             <h3 className="text-white font-bold text-base">Create Account</h3>
             <p className="text-slate-400 text-sm leading-relaxed">Open HashPack and create a new Hedera account. Write down your 24-word seed phrase safely. Never share it with anyone.</p>
          </div>

          <div className="space-y-2.5 relative pl-10">
             <div className="absolute top-0 left-0 w-6 h-6 rounded-full bg-[#2A2D3A] text-slate-300 font-bold flex items-center justify-center text-xs ring-4 ring-[#111318]">3</div>
             <div className="absolute top-6 left-3 w-px h-full bg-[#2A2D3A]" />
             <h3 className="text-white font-bold text-base">Get Test HBAR</h3>
             <p className="text-slate-400 text-sm leading-relaxed">Go to portal.hedera.com, click Faucet and receive 100 free test HBAR.</p>
             <a href="https://portal.hedera.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-lg bg-[#00FFB2]/10 text-[#00FFB2] hover:bg-[#00FFB2]/20 hover:text-[#00e6a0] transition-colors mt-2">
               Go to Faucet <ExternalLink size={14} />
             </a>
          </div>

          <div className="space-y-2.5 relative pl-10">
             <div className="absolute top-0 left-0 w-6 h-6 rounded-full bg-[#2A2D3A] text-slate-300 font-bold flex items-center justify-center text-xs ring-4 ring-[#111318]">4</div>
             <div className="absolute top-6 left-3 w-px h-[10px] bg-[#2A2D3A]" />
             <h3 className="text-white font-bold text-base">Connect Here</h3>
             <p className="text-slate-400 text-sm leading-relaxed">Click Connect Wallet on this page, select HashPack, and approve the connection in HashPack.</p>
          </div>

          <div className="space-y-2.5 relative pl-10 pt-2 border-t border-[#2A2D3A]/50">
             <div className="absolute top-2 left-0 w-6 h-6 rounded-full bg-[#00FFB2]/20 text-[#00FFB2] font-bold flex items-center justify-center text-xs ring-4 ring-[#111318] shadow-[0_0_10px_rgba(0,255,178,0.2)]">5</div>
             <h3 className="text-[#00FFB2] font-bold text-base">You are ready</h3>
             <p className="text-slate-400 text-sm leading-relaxed">Your account ID shows in the top right. The agent can now show your real portfolio natively!</p>
          </div>

        </div>
      </div>
    </div>
  );
}
