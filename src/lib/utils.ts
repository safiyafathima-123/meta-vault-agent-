import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatUSD(value: number, compact = false): string {
  if (compact && value >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`;
  if (compact && value >= 1_000)     return `$${(value / 1_000).toFixed(1)}K`;
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

export function formatAPY(apy: number): string {
  return `${(apy * 100).toFixed(2)}%`;
}

export function formatPercent(value: number): string {
  return `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`;
}

export function riskLabel(score: number): "Low" | "Medium" | "High" {
  if (score < 33) return "Low";
  if (score < 66) return "Medium";
  return "High";
}

export function riskColor(score: number): string {
  if (score < 33) return "#00FFB2";
  if (score < 66) return "#F59E0B";
  return "#EF4444";
}

export function timeAgo(ms: number): string {
  const diff = Date.now() - ms;
  if (diff < 60_000)    return "just now";
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m ago`;
  return `${Math.floor(diff / 3_600_000)}h ago`;
}

export function generateSparkline(length = 24): number[] {
  let val = 50 + Math.random() * 20;
  return Array.from({ length }, () => {
    val += (Math.random() - 0.48) * 5;
    val  = Math.max(10, Math.min(90, val));
    return val;
  });
}
