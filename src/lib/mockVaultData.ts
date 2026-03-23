import { Vault, VaultMetrics } from '../types';

// --- WINNING HACKATHON DEMO TOGGLE ---
// Change this to true during the demo to simulate a massive APY and Momentum spike on Vault B.
// The agent will detect this immediate anomaly and visually trigger a REALLOCATE event!
export const DEMO_FLOW_TRIGGER_VAULT_B_SPIKE = true;


export const mockVaults: Vault[] = [
  { id: 'v1', name: 'Bonzo USDC Base', protocol: 'Bonzo', asset: 'USDC', address: '0x0000000000000000000000000000000000000001', riskTier: 'SAFE' },
  { id: 'v2', name: 'Bonzo USDT Premium', protocol: 'Bonzo', asset: 'USDT', address: '0x0000000000000000000000000000000000000002', riskTier: 'SAFE' },
  { id: 'v3', name: 'Bonzo HBAR Core', protocol: 'Bonzo', asset: 'HBAR', address: '0x0000000000000000000000000000000000000003', riskTier: 'MEDIUM' },
  { id: 'v4', name: 'SaucerSwap USDC-HBAR LP', protocol: 'SaucerSwap', asset: 'USDC-HBAR', address: '0x0000000000000000000000000000000000000004', riskTier: 'RISKY' },
  { id: 'v5', name: 'Bonzo Wrapped ETH', protocol: 'Bonzo', asset: 'WETH', address: '0x0000000000000000000000000000000000000005', riskTier: 'MEDIUM' }
];

export const mockMetrics: Record<string, VaultMetrics> = {
  v1: { apy: 5.2, volatility: 0.05, tvl: 15000000, utilization: 0.60, capitalOutflows: 100000, trendMomentum: 0.2, exitCost: 0.05 },
  v2: { 
    apy: DEMO_FLOW_TRIGGER_VAULT_B_SPIKE ? 45.0 : 6.8, 
    volatility: 0.08, 
    tvl: 8000000, 
    utilization: 0.85, 
    capitalOutflows: 500000, 
    trendMomentum: DEMO_FLOW_TRIGGER_VAULT_B_SPIKE ? 1.0 : 0.5, 
    exitCost: 0.08 
  },
  v3: { apy: 12.5, volatility: 0.45, tvl: 25000000, utilization: 0.50, capitalOutflows: 2000000, trendMomentum: -0.1, exitCost: 0.15 },
  v4: { apy: 18.2, volatility: 0.65, tvl: 5000000, utilization: 0.40, capitalOutflows: 50000, trendMomentum: 0.8, exitCost: 0.50 },
  v5: { apy: 4.5, volatility: 0.15, tvl: 40000000, utilization: 0.90, capitalOutflows: 5000000, trendMomentum: -0.4, exitCost: 0.20 }
};
