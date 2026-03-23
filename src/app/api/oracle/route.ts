import { NextResponse } from "next/server";

const MOCK = [
  { symbol: "HBAR",  priceUsd: 0.094, change24h:  3.21, volume24h: 82_000_000, timestamp: Date.now() },
  { symbol: "USDC",  priceUsd: 1.000, change24h:  0.01, volume24h: 120_000_000, timestamp: Date.now() },
  { symbol: "HBARX", priceUsd: 0.101, change24h:  2.87, volume24h: 4_000_000,  timestamp: Date.now() },
];

export async function GET() {
  return NextResponse.json({ prices: MOCK });
}
