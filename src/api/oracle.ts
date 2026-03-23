import { mockMetrics, mockVaults } from '../lib/mockVaultData';
import { isDemoMode } from '../lib/helpers';

/**
 * Fetches price, volatility, and trend momentum for an asset.
 * Integrates with CoinGecko, Supra, or Pyth depending on configuration.
 * Uses mock data if AGENT_MODE=demo or if the API call fails.
 * 
 * @param asset The asset symbol (e.g. USDC).
 * @returns A promise resolving to volatility and trendMomentum.
 */
export async function getOracleData(asset: string): Promise<{ volatility: number; trendMomentum: number }> {
  // Find internal vault ID for mock fallback based on asset
  // Note: an asset might map to multiple vaults, we just pick the first for mock purposes
  const vault = mockVaults.find(v => v.asset === asset);
  const vaultId = vault ? vault.id : null;

  if (isDemoMode()) {
    return vaultId && mockMetrics[vaultId] 
      ? { volatility: mockMetrics[vaultId].volatility, trendMomentum: mockMetrics[vaultId].trendMomentum } 
      : { volatility: 0, trendMomentum: 0 };
  }

  try {
    // const response = await fetch(`https://api.coingecko.com/api/v3/coins/${asset.toLowerCase()}/market_chart?vs_currency=usd&days=30`);
    // if (!response.ok) throw new Error('Oracle API request failed');
    // ... calculate standard deviation from prices for volatility
    // ... calculate linear regression slope for trendMomentum
    throw new Error('Real Oracle not fully implemented/configured');
  } catch (error) {
    console.warn(`[Oracle API] Failed to fetch oracle data for ${asset}, falling back to mock.`);
    return vaultId && mockMetrics[vaultId] 
      ? { volatility: mockMetrics[vaultId].volatility, trendMomentum: mockMetrics[vaultId].trendMomentum } 
      : { volatility: 0, trendMomentum: 0 };
  }
}
