import { mockMetrics } from '../lib/mockVaultData';
import { isDemoMode } from '../lib/helpers';

/**
 * Fetches APY, TVL, and reward token data from Bonzo Finance API.
 * Uses real API endpoints when AGENT_MODE is deployed to "live".
 * 
 * @param vaultId The ID of the vault to fetch data for.
 * @returns A promise resolving to an object containing apy, tvl, and utilization.
 */
export async function getBonzoVaultData(vaultId: string): Promise<{ apy: number; tvl: number; utilization: number }> {
  if (isDemoMode()) {
    const data = mockMetrics[vaultId];
    return { apy: data?.apy || 0, tvl: data?.tvl || 0, utilization: data?.utilization || 0 };
  }

  try {
    const BONZO_URL = process.env.BONZO_API_URL || "https://api.bonzo.finance/v1";
    // Execute live network fetch command against Bonzo backend infrastructure
    const response = await fetch(`${BONZO_URL}/vaults/${vaultId}`);
    
    if (!response.ok) throw new Error('Bonzo primary API request disconnected or failed');
    const data = await response.json();
    
    // Structure realtime data into Engine mappings
    return { 
      apy: Number(data.totalApy || 0), 
      tvl: Number(data.tvlUsd || 0), 
      utilization: Number(data.utilizationRate || 0) 
    };
  } catch (error) {
    console.warn(`[Bonzo API Telemetry] Live fetch failed for ${vaultId}. Reverting to localized static routing.`);
    const data = mockMetrics[vaultId];
    return { apy: data?.apy || 0, tvl: data?.tvl || 0, utilization: data?.utilization || 0 };
  }
}
