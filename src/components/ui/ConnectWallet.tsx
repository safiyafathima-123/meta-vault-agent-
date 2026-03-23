"use client";

import React, { useState, useRef, useEffect } from "react";
import { Link2, ChevronDown, ExternalLink, ShieldCheck, Wallet, Lock, Search } from "lucide-react";
import { useWallet } from "@/context/WalletContext";
import { Tooltip } from "./Tooltip";
import { HashPackGuide } from "./HashPackGuide";

export function ConnectWallet() {
  const { isConnected, accountId, network, balance, walletType, connect, disconnect } = useWallet();
  const [modalOpen, setModalOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [manualId, setManualId] = useState("");
  const [showGuide, setShowGuide] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleConnect = async (type: string) => {
    await connect(type, manualId);
    setModalOpen(false);
  };

  const formatId = (id: string | null) => {
    if (!id) return "";
    if (id.startsWith("0x")) return `${id.slice(0, 6)}...${id.slice(-4)}`;
    return id;
  };

  if (isConnected) {
    return (
      <div className="relative" ref={dropdownRef}>
        <button 
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#111318] border border-[#2A2D3A] hover:border-[#00FFB2] text-white font-mono text-sm shadow-[0_0_15px_rgba(0,255,178,0.1)] transition-all"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#00FFB2] animate-pulse shadow-[0_0_8px_#00FFB2]" />
          {formatId(accountId)}
          <ChevronDown size={14} className={`text-slate-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
        </button>

        {dropdownOpen && (
          <div className="absolute right-0 top-full mt-2 w-64 bg-[#111318] border border-[#2A2D3A] rounded-xl shadow-2xl overflow-hidden z-50 animate-in slide-in-from-top-2 duration-200">
            <div className="p-4 border-b border-[#2A2D3A] bg-[#0A0B0F]/50">
              <div className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Connected Network</div>
              <div className="flex items-center gap-2 text-white font-medium">
                <ShieldCheck size={16} className="text-[#8259EF]" /> Hedera {network}
              </div>
            </div>
            <div className="p-4 border-b border-[#2A2D3A] flex justify-between items-center">
              <span className="text-sm text-slate-400">Balance</span>
              <span className="text-white font-mono font-bold tracking-wide">
                {balance !== null ? `${balance.toFixed(2)} ℏ` : '...'}
              </span>
            </div>
            <div className="p-2">
              <a 
                href={`https://hashscan.io/${network}/account/${accountId}`}
                target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-between w-full p-3 text-sm text-slate-300 hover:text-white hover:bg-[#2A2D3A]/30 rounded-lg transition-colors"
                onClick={() => setDropdownOpen(false)}
              >
                View on HashScan <ExternalLink size={14} />
              </a>
              <button 
                onClick={() => { disconnect(); setDropdownOpen(false); }}
                className="flex items-center justify-between w-full p-3 text-sm font-bold text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-lg transition-colors"
              >
                Disconnect
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      <button 
        onClick={() => setModalOpen(true)}
        className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00FFB2]/10 border border-[#00FFB2] text-white font-bold text-sm tracking-wide hover:bg-[#00FFB2]/20 hover:shadow-[0_0_20px_rgba(0,255,178,0.3)] transition-all duration-300"
      >
        <Link2 size={16} className="text-[#00FFB2]" /> Connect Wallet
      </button>

      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in zoom-in-95 duration-200" onClick={(e) => { if (e.target === e.currentTarget) setModalOpen(false) }}>
          <div className="bg-[#111318] border border-[#2A2D3A] rounded-2xl w-full max-w-md shadow-2xl overflow-hidden flex flex-col max-h-screen">
            <div className="px-6 py-5 border-b border-[#2A2D3A] flex items-center justify-between bg-[#0A0B0F]/50 shrink-0">
              <div className="flex items-center gap-3">
                <Wallet className="text-[#00FFB2]" size={24} />
                <div>
                  <h2 className="text-lg font-black text-white tracking-wide leading-tight">Connect Your Wallet</h2>
                  <p className="text-xs text-slate-400">Choose how to connect to Hedera</p>
                </div>
              </div>
              <button onClick={() => setModalOpen(false)} className="p-2 hover:bg-[#2A2D3A] rounded-xl text-slate-400 hover:text-white transition-colors">
                <Lock size={18} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <Tooltip side="left" content="HashPack is the most popular Hedera wallet. Download the Chrome extension or mobile app. Supports all HBAR operations. Your private key stays in HashPack — never shared. Website: hashpack.app">
                <button 
                  onClick={() => handleConnect("hashpack")}
                  className="w-full p-4 rounded-xl border border-[#2A2D3A] bg-[#0A0B0F] hover:border-[#8259EF] hover:bg-[#8259EF]/5 transition-all text-left group relative overflow-hidden"
                >
                  <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#8259EF]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex items-center justify-between mb-1 relative z-10">
                    <span className="font-bold text-white text-base flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#8259EF] shadow-[0_0_5px_#8259EF]"></div> HashPack</span>
                    <span className="text-xs font-bold text-[#8259EF] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">Connect <ExternalLink size={12}/></span>
                  </div>
                  <div className="text-xs text-slate-400 font-medium relative z-10">Most popular Hedera wallet.<br/>Native HBAR support.</div>
                </button>
              </Tooltip>

              <Tooltip side="left" content="MetaMask works with Hedera via EVM compatibility. Your existing MetaMask connects to Hedera testnet by adding a custom network with Chain ID 296. The app will add this network automatically.">
                <button 
                  onClick={() => handleConnect("metamask")}
                  className="w-full p-4 rounded-xl border border-[#2A2D3A] bg-[#0A0B0F] hover:border-[#F6851B] hover:bg-[#F6851B]/5 transition-all text-left group relative overflow-hidden"
                >
                  <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#F6851B]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex items-center justify-between mb-1 relative z-10">
                    <span className="font-bold text-white text-base flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#F6851B] shadow-[0_0_5px_#F6851B]"></div> MetaMask</span>
                    <span className="text-xs font-bold text-[#F6851B] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">Connect <ExternalLink size={12}/></span>
                  </div>
                  <div className="text-xs text-slate-400 font-medium relative z-10">Connect via Hedera EVM.<br/>Uses Hedera JSON-RPC Relay.</div>
                </button>
              </Tooltip>

              <Tooltip side="left" content="Blade is a Hedera-native wallet available as a Chrome extension and mobile app. Built specifically for the Hedera ecosystem. Website: bladewallet.io">
                <button 
                  onClick={() => handleConnect("blade")}
                  className="w-full p-4 rounded-xl border border-[#2A2D3A] bg-[#0A0B0F] hover:border-[#F59E0B] hover:bg-[#F59E0B]/5 transition-all text-left group relative overflow-hidden"
                >
                   <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#F59E0B]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex items-center justify-between mb-1 relative z-10">
                    <span className="font-bold text-white text-base flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#F59E0B] shadow-[0_0_5px_#F59E0B]"></div> Blade Wallet</span>
                    <span className="text-xs font-bold text-[#F59E0B] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">Connect <ExternalLink size={12}/></span>
                  </div>
                  <div className="text-xs text-slate-400 font-medium relative z-10">Hedera native ecosystem security.</div>
                </button>
              </Tooltip>

              <div className="flex items-center justify-center gap-4 py-2 opacity-80">
                <div className="h-px w-full bg-[#2A2D3A]" />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest shrink-0">OR</span>
                <div className="h-px w-full bg-[#2A2D3A]" />
              </div>

              <Tooltip side="left" content="Enter your Hedera account ID to view its dashboard in read-only mode. No wallet needed. No signing required. You cannot execute transactions in this mode.">
                <div className="p-4 rounded-xl border border-[#2A2D3A] bg-[#0A0B0F]">
                  <div className="flex items-center justify-between mb-3">
                     <span className="font-bold text-white text-sm">Enter Account ID manually</span>
                     <span className="text-[10px] font-black uppercase tracking-widest text-[#00FFB2] border border-[#00FFB2]/20 bg-[#00FFB2]/10 px-2.5 py-1 rounded">Read-Only</span>
                  </div>
                  <div className="flex gap-2 relative">
                    <input 
                      type="text" 
                      placeholder="0.0.123456" 
                      value={manualId}
                      onChange={(e) => setManualId(e.target.value)}
                      className="bg-[#111318] border border-[#2A2D3A] rounded-lg px-4 py-2.5 text-sm text-white font-mono w-full focus:outline-none focus:border-[#8259EF] transition-colors"
                    />
                    <button 
                      onClick={() => handleConnect("manual")}
                      disabled={!manualId}
                      className="px-5 py-2.5 bg-[#8259EF] text-white font-bold text-sm flex items-center gap-2 rounded-lg hover:bg-[#9b76f5] disabled:opacity-50 transition-colors"
                    >
                      <Search size={16} /> View
                    </button>
                  </div>
                </div>
              </Tooltip>
            </div>

            <div className="px-6 py-5 border-t border-[#2A2D3A] bg-[#0A0B0F]/30 shrink-0">
               <div className="flex items-start gap-4 mb-5 text-sm font-medium text-slate-400">
                 <Lock size={18} className="shrink-0 text-[#00FFB2] mt-0.5" />
                 <p className="leading-relaxed">Your private key is <strong className="text-slate-200">never accessed or stored</strong> by this app. Connection uses standard WalletConnect.</p>
               </div>
               <div className="flex items-center justify-between bg-[#111318] border border-[#2A2D3A] p-4 rounded-xl">
                 <span className="text-xs font-bold uppercase tracking-widest text-slate-500">New to Hedera wallets?</span>
                 <button onClick={() => setShowGuide(true)} className="text-xs font-bold text-[#8259EF] hover:text-[#00FFB2] transition-colors flex items-center gap-1.5 uppercase tracking-wide">
                   HashPack Guide <ExternalLink size={14} />
                 </button>
               </div>
            </div>

          </div>
        </div>
      )}

      {showGuide && <HashPackGuide onClose={() => setShowGuide(false)} />}
    </>
  );
}
