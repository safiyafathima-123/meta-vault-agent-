"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal } from "lucide-react";

interface LogEntry {
  id: string;
  time: string;
  type: 'FETCH' | 'SUCCESS' | 'HOLD' | 'REALLOCATE' | 'WARNING' | 'ERROR';
  message: string;
  subMessage?: string;
}

export function AgentActivityFeed({ initialLogs }: { initialLogs?: LogEntry[] }) {
  const [logs, setLogs] = useState<LogEntry[]>(initialLogs || [
    { id: '1', time: '14:35:02', type: 'FETCH', message: 'Scanning vaults on Bonzo Finance' },
    { id: '2', time: '14:35:01', type: 'SUCCESS', message: 'Prices fetched: HBAR=$0.094' },
    { id: '3', time: '14:35:00', type: 'SUCCESS', message: 'Cycle #47 started' },
    { id: '4', time: '14:30:05', type: 'HOLD', message: 'Decision: HOLD', subMessage: 'Score delta 3.1 < threshold 5.0' },
    { id: '5', time: '14:30:04', type: 'SUCCESS', message: 'Scored 5 vaults', subMessage: '#1 HBAR Lending 71.3' },
    { id: '6', time: '14:30:03', type: 'SUCCESS', message: 'Liquidity flows fetched' },
    { id: '7', time: '14:30:02', type: 'SUCCESS', message: 'Volatility computed' },
    { id: '8', time: '14:30:01', type: 'SUCCESS', message: 'Prices fetched' },
    { id: '9', time: '14:30:00', type: 'SUCCESS', message: 'Cycle #46 started' },
    { id: '10', time: '14:25:08', type: 'REALLOCATE', message: 'REALLOCATE executed', subMessage: 'USDC Stable → HBAR Lending | TX: 0.0.8066557@...' }
  ]);

  // Simulated live feed updates for hackathon demo
  useEffect(() => {
    const interval = setInterval(() => {
      // In a real app this would sync via WebSockets
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const getIcon = (type: string) => {
    switch(type) {
      case 'FETCH': return '🔵';
      case 'SUCCESS': return '✅';
      case 'HOLD': return '⏸';
      case 'REALLOCATE': return '⟳';
      case 'WARNING': return '⚠️';
      case 'ERROR': return '❌';
      default: return '➡️';
    }
  };

  const getColor = (type: string) => {
    switch(type) {
      case 'FETCH': return 'text-blue-400';
      case 'SUCCESS': return 'text-[#00FFB2]';
      case 'HOLD': return 'text-slate-500';
      case 'REALLOCATE': return 'text-[#8259EF]';
      case 'WARNING': return 'text-yellow-400';
      case 'ERROR': return 'text-red-400';
      default: return 'text-slate-300';
    }
  };

  return (
    <div className="bg-[#111318] border border-[#2A2D3A] rounded-2xl overflow-hidden flex flex-col h-[500px]">
      <div className="p-4 border-b border-[#2A2D3A] bg-[#0A0B0F]/50 flex items-center justify-between">
        <h3 className="font-bold text-white flex items-center gap-2 text-sm uppercase tracking-wider font-mono">
          <Terminal size={16} className="text-[#8259EF]" />
          Live Agent Activity
        </h3>
        <span className="text-xs font-mono text-[#00FFB2] bg-[#00FFB2]/10 px-2 py-1 rounded">FEED 🟢</span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-3 font-mono text-sm no-scrollbar">
        <AnimatePresence initial={false}>
          {logs.map((log) => (
            <motion.div
              key={log.id}
              initial={{ opacity: 0, y: -20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              className="flex gap-4 items-start"
            >
              <span className="text-[#5C6480] shrink-0">{log.time}</span>
              <div className="flex gap-2">
                <span className="shrink-0 leading-tight">{getIcon(log.type)}</span>
                <div className="flex flex-col">
                  <span className={`font-medium ${getColor(log.type)}`}>{log.message}</span>
                  {log.subMessage && (
                    <span className="text-[#9BA3BF] text-xs mt-0.5">{log.subMessage}</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
