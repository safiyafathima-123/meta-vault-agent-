"use client";
import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const APY_HISTORY = [
  { time: "00:00", hbar: 5.1, usdt: 6.2, weth: 4.1, lp: 16.2 },
  { time: "04:00", hbar: 5.5, usdt: 6.5, weth: 4.0, lp: 16.0 },
  { time: "08:00", hbar: 6.1, usdt: 6.3, weth: 4.2, lp: 16.5 },
  { time: "12:00", hbar: 8.5, usdt: 6.5, weth: 4.3, lp: 17.1 },
  { time: "16:00", hbar: 11.2, usdt: 6.6, weth: 4.4, lp: 17.8 },
  { time: "20:00", hbar: 12.4, usdt: 6.8, weth: 4.5, lp: 18.2 },
  { time: "Now",   hbar: 12.5, usdt: 6.8, weth: 4.5, lp: 18.2 },
];

const LINES = [
  { key: "hbar",  name: "Bonzo HBAR",   color: "#00FFB2" },
  { key: "usdt",  name: "Bonzo USDT",   color: "#8259EF" },
  { key: "weth",  name: "Bonzo WETH",   color: "#F59E0B" },
  { key: "lp",    name: "SaucerSwap LP",color: "#D946EF" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#111318] border border-[#2A2D3A] rounded-xl p-4 text-xs font-mono shadow-xl">
      <div className="text-slate-400 mb-3 border-b border-[#2A2D3A] pb-2">{label}</div>
      <div className="space-y-2">
        {payload.map((p: any) => (
          <div key={p.dataKey} className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
            <span className="text-slate-300 w-24">{p.name}:</span>
            <span style={{ color: p.color }} className="font-bold text-sm">{p.value.toFixed(2)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export function ApyChart() {
  return (
    <div className="rounded-2xl border border-[#2A2D3A] bg-[#111318] p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-semibold text-white tracking-wide">Macro Vault APY Trends (24h)</h2>
        <span className="text-xs text-slate-500 font-mono bg-[#0A0B0F] px-3 py-1 rounded-full border border-[#2A2D3A]">Annualised %</span>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={APY_HISTORY} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2A2D3A" vertical={false} />
          <XAxis dataKey="time" tick={{ fill: "#5C6480", fontSize: 11 }} tickLine={false} axisLine={false} />
          <YAxis tick={{ fill: "#5C6480", fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#2A2D3A', strokeWidth: 2 }} />
          <Legend
            wrapperStyle={{ fontSize: 12, paddingTop: 20 }}
            formatter={(value) => <span className="text-slate-400 font-medium ml-2">{value}</span>}
          />
          {LINES.map((l) => (
            <Line key={l.key} type="monotone" dataKey={l.key} name={l.name}
              stroke={l.color} strokeWidth={3} dot={{ r: 0 }} activeDot={{ r: 6, strokeWidth: 0, fill: l.color }} />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
