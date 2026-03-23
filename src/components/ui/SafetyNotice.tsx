"use client";
import React, { useState, useEffect } from "react";
import { Lock, CheckCircle2, ShieldAlert } from "lucide-react";

export function SafetyNotice() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem("mv_safety_notice_seen");
    if (!seen) {
      setShow(true);
    }
  }, []);

  if (!show) return null;

  const handleUnderstand = () => {
    localStorage.setItem("mv_safety_notice_seen", "true");
    setShow(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md animate-in fade-in zoom-in duration-300">
      <div className="bg-[#1a1c23] border border-yellow-500/30 rounded-2xl w-full max-w-md shadow-[0_0_50px_rgba(234,179,8,0.15)] overflow-hidden">
        <div className="bg-yellow-500/10 p-6 border-b border-yellow-500/20">
          <div className="flex items-center gap-3">
            <Lock className="text-yellow-500" size={24} />
            <h2 className="text-lg font-black text-white tracking-wide">YOUR KEYS STAY WITH YOU</h2>
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3 block">This application NEVER:</span>
            <ul className="space-y-3 text-sm text-slate-300 font-medium pb-2 border-b border-[#2A2D3A]">
              <li className="flex items-start gap-3"><span className="text-red-400 mt-0.5">❌</span> Asks for your private key</li>
              <li className="flex items-start gap-3"><span className="text-red-400 mt-0.5">❌</span> Stores your seed phrase</li>
              <li className="flex items-start gap-3"><span className="text-red-400 mt-0.5">❌</span> Has access to your wallet credentials</li>
            </ul>
          </div>
          
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3 block pt-2">This application ONLY:</span>
            <ul className="space-y-3 text-sm text-slate-300 font-medium">
              <li className="flex items-start gap-3"><CheckCircle2 size={18} className="text-[#00FFB2] shrink-0 mt-0.5"/> Reads your account ID (public information)</li>
              <li className="flex items-start gap-3"><CheckCircle2 size={18} className="text-[#00FFB2] shrink-0 mt-0.5"/> Requests transaction approval via your wallet</li>
              <li className="flex items-start gap-3"><CheckCircle2 size={18} className="text-[#00FFB2] shrink-0 mt-0.5"/> Lets you strictly approve every transaction inside HashPack</li>
            </ul>
          </div>

          <div className="bg-[#0A0B0F] rounded-xl p-5 border border-[#2A2D3A]/80 shadow-inner flex flex-col sm:flex-row gap-4 items-start text-sm text-slate-400 leading-relaxed">
            <ShieldAlert size={28} className="text-yellow-500 shrink-0" />
            <p>All transactions automatically require <strong className="text-white">YOUR explicit approval</strong> in your wallet app before they execute.</p>
          </div>
          
          <button 
            onClick={handleUnderstand}
            className="w-full py-4 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-black font-black tracking-wide uppercase transition-colors text-sm shadow-[0_0_20px_rgba(234,179,8,0.2)]"
          >
            I Understand &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
