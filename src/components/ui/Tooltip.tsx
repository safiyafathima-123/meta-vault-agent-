"use client";

import React, { ReactNode } from "react";

export function Tooltip({ children, content, side = "top" }: { children: ReactNode; content: ReactNode, side?: "top" | "bottom" | "left" | "right" }) {
  const positioning = {
    top: "bottom-full mb-3 left-1/2 -translate-x-1/2",
    bottom: "top-full mt-3 left-1/2 -translate-x-1/2",
    left: "right-full mr-3 top-1/2 -translate-y-1/2",
    right: "left-full ml-3 top-1/2 -translate-y-1/2"
  };

  return (
    <div className="relative group inline-flex items-center cursor-help">
      {children}
      <div className={`absolute z-50 w-72 p-4 rounded-xl bg-[#111318]/95 backdrop-blur-md border border-[#00FFB2]/30 shadow-[0_8px_32px_rgba(0,0,0,0.4)] opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none text-xs leading-relaxed text-slate-300 font-sans ${positioning[side]} invisible group-hover:visible`}>
        {content}
      </div>
    </div>
  );
}
