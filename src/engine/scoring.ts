import { VaultMetrics, VaultScore, ScoringWeights } from '../types';
import { calculateLiquidityRisk } from '../lib/helpers';

/**
 * Calculates the final score for a vault based on dynamically injected weights.
 * Strict adherence to the 5-variable model:
 * Score = (APY * α) - (Volatility * β) - (Liquidity * γ) - (Exit Cost * δ) + (Momentum * ε)
 * 
 * @param vaultId String identifier of the vault
 * @param metrics The VaultMetrics to calculate the score from
 * @param weights Dynamic weights from the simulation engine (or defaults summing to 1.0)
 * @returns A VaultScore object containing the final score and exact breakdown
 */
export function calculateVaultScore(
  vaultId: string, 
  metrics: VaultMetrics,
  weights: ScoringWeights = { apy: 0.4, volatility: 0.2, liquidityRisk: 0.2, exitCost: 0.1, trendMomentum: 0.1 }
): VaultScore {
  const { apy, volatility, tvl, utilization, capitalOutflows, trendMomentum, exitCost } = metrics;
  
  const liquidityRisk = calculateLiquidityRisk(tvl, utilization, capitalOutflows);
  
  const normalizedVolatility = volatility * 100;
  const normalizedLiquidityRisk = Math.min(liquidityRisk, 100);
  const normalizedMomentum = trendMomentum * 10;
  const normalizedExitCost = exitCost * 10; // Scaling up fractional gas/unstaking costs
  
  const apyContribution = apy * weights.apy;
  const volatilityPenalty = normalizedVolatility * weights.volatility;
  const liquidityPenalty = normalizedLiquidityRisk * weights.liquidityRisk;
  const exitPenalty = normalizedExitCost * weights.exitCost;
  const momentumBonus = normalizedMomentum * weights.trendMomentum;
  
  const score = apyContribution - volatilityPenalty - liquidityPenalty - exitPenalty + momentumBonus;
  
  return {
    vaultId,
    score,
    metrics,
    breakdown: {
      apyContribution,
      volatilityPenalty,
      liquidityPenalty,
      exitPenalty,
      momentumBonus
    }
  };
}
